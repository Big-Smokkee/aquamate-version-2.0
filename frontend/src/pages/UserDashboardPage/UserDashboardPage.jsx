import Footer from '../../components/Footer/Footer';
import Drawer from '../../UserDashboardLayout/Drawer/Drawer';

const UserDashboardPage = () => {

    return (
        <>
            <div className='flex'>
                <Drawer></Drawer>
            </div>
            <Footer></Footer>
        </>
    );
};

export default UserDashboardPage;