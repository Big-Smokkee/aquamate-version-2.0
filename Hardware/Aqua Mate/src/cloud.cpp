// cloud.cpp - Wi-Fi + HTTP POST in its own task, so the UI and heater never wait.
#include "cloud.h"
#include <WiFiClientSecure.h>
#include <Arduino.h>
#include <HTTPClient.h>
#include <WiFi.h>
#include <math.h>

#include "secrets.h"
#include "sensors.h"
#include "settings.h"

namespace {

constexpr uint32_t SEND_EVERY_MS = 10000;

// ESTIMATE only: DFRobot SEN0189 curve, scaled so your calibrated clear-water
// voltage maps to 4.2 V. Not lab-accurate NTU.
float estimateNtu(float sensorV, float clearV) {
  const float v = sensorV * 4.2f / clearV;
  if (v < 2.5f) return 3000.0f;
  const float ntu = -1120.4f * v * v + 5742.3f * v - 4352.9f;
  return constrain(ntu, 0.0f, 3000.0f);
}

// Appends ,"key":value only when the reading is valid (never sends fake values).
void addField(String& json, const char* key, bool valid, float value) {
  if (!valid) return;
  json += ",\"";
  json += key;
  json += "\":";
  json += String(value, 2);
}

String buildPayload() {
  SensorSnapshot d;
  sensorsGetSnapshot(d);

  String json = String("{\"deviceId\":\"") + DEVICE_ID + "\"";
  addField(json, "temperature", d.waterC.valid, d.waterC.value);  // water, not air
  addField(json, "ph", d.ph.valid, d.ph.value);
  addField(json, "turbidity", d.clarityPct.valid,
           estimateNtu(d.turbidityV.value, settingsGet().clearWaterV));
  addField(json, "humidity", d.humidityPct.valid, d.humidityPct.value);
  addField(json, "waterLevel", d.levelPct.valid, d.levelPct.value);
  json += "}";
  return json;
}

void cloudTask(void*) {
  WiFi.mode(WIFI_STA);
  WiFi.setAutoReconnect(true);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  for (;;) {
    vTaskDelay(pdMS_TO_TICKS(SEND_EVERY_MS));

    if (WiFi.status() != WL_CONNECTED) {
      Serial.println(F("[CLOUD] Wi-Fi not connected, retrying"));
      WiFi.disconnect();
      WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
      continue;
    }

    // WiFiClient client;  // plain http: backend runs on the laptop
  WiFiClientSecure client;
  client.setInsecure();
    HTTPClient http;
    http.setConnectTimeout(15000);
    http.setTimeout(15000);
    if (!http.begin(client, API_URL)) {
      Serial.println(F("[CLOUD] Bad API_URL"));
      continue;
    }
    http.addHeader("Content-Type", "application/json");

    const String body = buildPayload();
    const int code = http.POST(body);
    Serial.printf("[CLOUD] sent %s -> HTTP %d\n", body.c_str(), code);
    if (code < 200 || code >= 300) Serial.println(http.getString());
    http.end();
  }
}

}  // namespace

void cloudStart() {
  xTaskCreatePinnedToCore(cloudTask, "cloud", 10240, nullptr, 1, nullptr, 0);
}
