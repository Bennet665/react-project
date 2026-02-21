import React from 'react'
import Useraddposts from './Useraddposts';
import Userviewallblog from './Userviewallblog';
import Userhomepage from './Userhomepage';

function Userdashboard() {
  const [activeComponent, setActiveComponent] = useState("home");

  const renderContent = () => {
    switch (activeComponent) {
      case "add":
        return <Useraddposts />;
      case "all":
        return <Userviewallblog />;
      default:
        return <Userhomepage />;
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Usernavbar setActiveComponent={setActiveComponent} />
      <div style={{ marginLeft: "250px", padding: "20px", width: "100%" }}>
        {renderContent()}
      </div>
    </div>
  );
}

export default Userdashboard