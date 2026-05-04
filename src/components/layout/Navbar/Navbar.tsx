import { UserCircle, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import { Link } from "react-router";

const Navbar: React.FC = () => (
  <>
    <div className="w-full shadow-sm p-3 flex justify-between items-center fixed bg-white">
      <div className="p-5 flex items-center justify-center gap-4 max-md:p-2">
        <UserCircle size={40} className="text-gray-700" />
        <div className="flex-col flex">
          <p className="text-sm">Hello,</p>
          <h1 className="font-semibold">UserPemilih</h1>
        </div>
      </div>
      <div>
        {false ? (
          <Link to={"/login"}>
            <Button className={"w-25 bg-red-200 text-red-800 p-2"}>
              <LogOut />
              Logout
            </Button>
          </Link>
        ) : (
          <Link to={"/login"}>
            <Button className={"w-25 bg-green-200 text-green-800"}>
              <LogIn />
              Login
            </Button>
          </Link>
        )}
      </div>
    </div>
  </>
);

export default Navbar;
