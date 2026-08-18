import React from "react";

import Sidebar from "../../components/Sidebar";
import Header2 from "../../components/Header2";
import ProfileBox from "../../components/ProfileSetting/ProfileBox";
function ProfileSetting(){
    return(
        <div>
            
            <div style={{display:"flex",flexDirection:'row',}}>
                <Sidebar /> 
                <div style={{ display:"flex", flexDirection:"column", height:'100vh', width:'100%', overflowX:'hidden'}}>
                    <Header2 />
                    <ProfileBox />
                </div>                              
            </div>
        </div>
    );
}
export default ProfileSetting;