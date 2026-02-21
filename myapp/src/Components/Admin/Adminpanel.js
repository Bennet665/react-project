import React from "react";
import Adminsidebar from "./Adminsidebar";
import Adminmanageusers from "./Adminmanageusers";
import Adminmanageposts from "./Adminmanageposts";
import Admindashboard from "./Admindashboard";
import AdminEditPost from "./Admineditposts";
import Adminsingleblog from "./Adminsingleblog";
import AdminPendingPosts from "./Adminpendingposts";
function Adminpanel({ type }) {
  return (
    <div className="container-fluid admin_main">
      <div className="row">
        <div className="col-lg-3 col-md-4 col-sm-12 adminmain-sidebar p-0">
          <Adminsidebar />
        </div>
        <div className="col-lg-9 col-md-8 col-sm-12 adminmain-content">
          {type =="dashboard" ?(
            <Admindashboard/>
          ):type == "manage-users" ? (
            <Adminmanageusers />
          ) : type == "manage-post" ? (
            <Adminmanageposts />
          ): type == "Admin-singlepost" ? (
            <Adminsingleblog />
          ) : type == "Admin-edit" ? (
            <AdminEditPost/>
          ) : type == "Admin-pendingposts" ? (
            <AdminPendingPosts/>
          ) :(
            ""
          )}
        </div>
      </div>
    </div>
  );
}

export default Adminpanel;
