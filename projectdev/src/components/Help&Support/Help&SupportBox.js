import react from "react";

function HelpSupportBox() {
  return (
    <div
      style={{
        width: "900px",
        height: "500px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        marginTop: "20px",
        marginLeft: "20px",
        // border: "1px solid #4ECDC4",
        borderTop:"3px solid #4ECDC4",
        boxShadow: "0px 4px 8px rgba(78, 205, 196, 0.3)",
        borderRadius: "30px",
        flexDirection: "column",
        boxSizing: "border-box",
  
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          textAlign: "left",
          marginBottom: "20px",
          paddingRight:"600px",
        }}
      >
        <p style={{ marginBottom: "15px",fontSize:"18px",fontStyle:"bold" ,fontWeight:700}}>Help & Support</p>
        <p style={{ marginTop: 0,fontSize:"15px",fontStyle:"semi-bold",fontWeight:500 }}>❓ Frequently Asked Questions</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px",   alignItem: "center",
          justifyContent: "center", marginBottom: "10px"
           
             }}>
        <div
          style={{
            width: "800px",
            height: "40px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "15px",
            
            
          
          }}
        >
          <p style={{ fontSize: "14px", fontWeight: 700, fontStyle: "bold",margin:0 }}>
            How do I update my profile?
          </p>
          <p style={{ fontSize: "14px", fontWeight: 400, fontStyle: "normal",marginTop:"5px" }}>
            Click on "Profile Settings" in the sidebar to edit your personal
            information, address, and other details.
          </p>
        </div>
        <div
          style={{
            width: "800px",
            height: "55px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "15px",
          }}
        >
          <p style={{ fontSize: "14px", fontWeight: 700, fontStyle: "bold",margin:0  }}>
            Is my data secure?
          </p>
          <p style={{ fontSize: "14px", fontWeight: 400, fontStyle: "normal",marginTop:"5px"  }}>
            This is a demo application that stores data in your browser's
            localStorage. In a production app, data would be encrypted and
            stored securely on servers.
          </p>
        </div>
        <div
          style={{
            width: "800px",
            height: "40px",
            border: "1px solid #4ECDC4",
            borderRadius: "15px",
            padding: "15px",
          }}
        >
          <p style={{ fontSize: "14px", fontWeight: 700, fontStyle: "bold",margin:0  }}>
            How do I change my password?
          </p>
          <p style={{ fontSize: "14px", fontWeight: 400, fontStyle: "normal",marginTop:"5px"  }}>
            Go to "Security" in the sidebar, enter your current password, then
            set and confirm your new password.
          </p>
        </div>
      </div>
     <div style={{textAlign:"left"}}>
         <p style={{ marginBottom: "10px",fontSize:"15px",fontStyle:"semi-bold",fontWeight:500 }}>📞Contact Support</p>
      <p style={{ fontSize: "14px", fontWeight: "400" }}>
        This is a demonstration application for learning web development. In a
        real application, you would find contact information and support
        <br /> options here.
      </p>
     </div>
    </div>
  );
}
export default HelpSupportBox;
