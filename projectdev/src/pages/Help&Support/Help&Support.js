import react from "react";
import HelpSupportBox from "../../components/Help&Support/Help&SupportBox";
import Sidebar from "../../components/Sidebar";
import Header2 from "../../components/Header2";
const HelpSupport = () => {
    return (
        <div style={{display:'flex', flexDirection:'row'}}> 
            <Sidebar />
           <div style={{display:"flex",flexDirection:'column', height:'100vh', width:'100%', overflowX:'hidden'}}>
             <Header2/>
            <HelpSupportBox />
                </div>  
        </div>
    );
}
export default HelpSupport;