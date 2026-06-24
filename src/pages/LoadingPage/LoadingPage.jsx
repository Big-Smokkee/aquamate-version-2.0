import logoImg from '../../assets/Aqua_Mate_Logo.png';

const LoadingPage = () => {
    return (
        <div className='animate-bounce flex items-center justify-center min-h-screen'>
            <img src={logoImg} alt="" />
        </div>
    );
};

export default LoadingPage;