import react from 'react';

import Sidebar from '../../components/Sidebar';
import Header2 from '../../components/Header2';
import SecurityBox from '../../components/Security/SecurityBox'; 
    

const Security = () => {
    return (
        <div style={{display:'flex', flexDirection:'row'}}>
            <Sidebar />
           <div style={{display:"flex",flexDirection:'column', height:'100vh', width:'100%', overflowY:'hidden',overflowX:'hidden'}}>
             <Header2/>
            <SecurityBox />
           </div>  
        </div>
    );
};  
export default Security;