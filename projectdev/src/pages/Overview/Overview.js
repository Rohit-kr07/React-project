import React from 'react';
import Sidebar from '../../components/Sidebar';
import Header2 from '../../components/Header2';
import OverBox from '../../components/Overview/OverviewBox';

const Overview = () => {
    
    return (
        <div style={{display:'flex', flexDirection:'row'}}>
            <Sidebar />
           <div style={{display:"flex",flexDirection:'column', height:'100vh', width:'100%', overflowX:'hidden'}}>
             <Header2/>
            <OverBox />
           </div>  
        </div>
    );
};  
export default Overview;