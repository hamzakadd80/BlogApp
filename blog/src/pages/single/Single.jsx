import Sidebar from '../../components/sidebar/Sidebar';
import Singlepost from '../../components/singlepost/Singlepost';
import TopBar from '../../components/topbar/TopBar';
import './single.css';

function Single() {
    return (<>
            <TopBar />
        <div className="single">
            <Singlepost />
            <Sidebar />
        </div>
    </>
    );
}

export default Single;