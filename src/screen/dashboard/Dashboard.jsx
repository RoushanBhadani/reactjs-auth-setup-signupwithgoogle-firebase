import React, { useEffect, useRef, useState } from "react";
import { Button } from "primereact/button";
import { Menu } from "primereact/menu";
import { useDispatch } from "react-redux";
import { logout } from "../../@redux/authSlice";
import { useGetProfileQuery } from "../../@redux/services/apiSlice";
import { Skeleton } from 'primereact/skeleton';
import { auth, db } from "../../@hooks/firebase";
import { doc, getDoc } from "firebase/firestore";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { data, isLoading, refetch } = useGetProfileQuery();
  const [userDetail, setUserDetails] = useState();

  const fetchUserData = async () => {
        auth.onAuthStateChanged(async (user)=>{
            console.log(user)
            const docRef=doc(db, "AuthUser",user.uid)
            const docSnap = await getDoc(docRef)

            if(docSnap.exists()){
                setUserDetails(docSnap?.data())
                console.log(docSnap?.data())
            }else{
                console.log("User not logged in")
            }
        })
    }

  useEffect(() => {
    refetch()
    fetchUserData()
  }, []);

  const handleLogout = () => {
    dispatch(logout());
  };

  const menuRight = useRef();

  const items = [
    {
      items: [
        {
          label: "Custom template",
          template: (item, options) => {
            return (
              <div
                className="p-menuitem-content"
                data-pc-section="content"
                onMouseMove={(e) => options.onMouseMove(e)}
              >
                <a onClick={handleLogout} className="p-menuitem-link">
                  Log Out
                </a>
              </div>
            );
          },
        },
      ],
    },
  ];
  return (
    <div className="flex justify-content-end mt-2">
      <div>
        <Menu
          model={items}
          popup
          ref={menuRight}
          id="popup_menu_right"
          popupAlignment="right"
        />
        {
          isLoading ? (
            <Skeleton height="2rem" className="mb-2"></Skeleton>
          ) : (
            <Button
          label={data?.data?.user?.username || userDetail?.username}
          icon="pi pi-user"
          className="mr-2"
          onClick={(event) => menuRight.current.toggle(event)}
          aria-controls="popup_menu_right"
          aria-haspopup
          text
        />
          )
        }
      </div>
    </div>
  );
};

export default Dashboard;
