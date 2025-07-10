
import {
  Button,
  Drawer,
  DrawerHeader,
  DrawerItems,
  Sidebar,
  SidebarItem,
  SidebarItemGroup,
  SidebarItems,
  TextInput,
} from "flowbite-react";
import { use, useState } from "react";
import {
  HiChartPie,
  HiClipboard,
  HiCollection,
  HiInformationCircle,
  HiLogin,
  HiPencil,
  HiSearch,
  HiShoppingBag,
  HiUsers,
} from "react-icons/hi";
import { MdMenuOpen } from 'react-icons/md';
import { AuthContext } from "../Context/AuthContext";
import toast from "react-hot-toast";
import { Link } from "react-router";
export default function NavDrawer() {
  const [isOpen, setIsOpen] = useState(true);
  const handleClose = () => setIsOpen(false);
  const { user, signOutUser } = use(AuthContext);
  const handleSignOut = () => {
    signOutUser()
      .then(() => {
        toast.success('Log Out Successfully');
      })
      .catch(error => console.log(error));
  };
  return (
    <>
      <div className="flex items-center justify-center">
        <nav onClick={() => setIsOpen(true)} className="bg-black text-2xl">
          <MdMenuOpen />
        </nav>
      </div>
      <Drawer open={isOpen} onClose={handleClose}>
        <DrawerHeader title="MENU" titleIcon={() => <></>} />
        <DrawerItems>
          <Sidebar
            aria-label="Sidebar with multi-level dropdown example"
            className="[&>div]:bg-transparent [&>div]:p-0"
          >
            <div className="flex h-full flex-col justify-between py-2">
              <div>
                <form className="pb-3 md:hidden">
                  <TextInput
                    icon={HiSearch}
                    type="search"
                    placeholder="Search"
                    required
                    size={32}
                  />
                </form>
                <SidebarItems>
                  <SidebarItemGroup>
                    <SidebarItem href="/dashboard" icon={HiChartPie}>
                      Dashboard
                    </SidebarItem>
                    <SidebarItem href="/" icon={HiShoppingBag}>
                      Home
                    </SidebarItem>
                    <SidebarItem href="/allTrainer" icon={HiUsers}>
                      All Trainer
                    </SidebarItem>
                    <SidebarItem href="/allClasses" icon={HiUsers}>
                      All Classes
                    </SidebarItem>
                    <SidebarItem href="/forum" icon={HiUsers}>
                      Forum
                    </SidebarItem>
                    {user ? (
                      <SidebarItem icon={HiLogin} onClick={handleSignOut}>
                        <Link >Log Out</Link>
                      </SidebarItem>
                    ) : (
                      <>
                        <SidebarItem href="/login" icon={HiLogin}>
                          Log in
                        </SidebarItem>
                        <SidebarItem href="/register" icon={HiPencil}>
                          Sign up
                        </SidebarItem>
                      </>
                    )}
                  </SidebarItemGroup>
                  <SidebarItemGroup>
                    <SidebarItem
                      href="https://github.com/themesberg/flowbite-react/"
                      icon={HiClipboard}
                    >
                      Docs
                    </SidebarItem>
                    <SidebarItem
                      href="https://flowbite-react.com/"
                      icon={HiCollection}
                    >
                      Components
                    </SidebarItem>
                    <SidebarItem
                      href="https://github.com/themesberg/flowbite-react/issues"
                      icon={HiInformationCircle}
                    >
                      Help
                    </SidebarItem>
                  </SidebarItemGroup>
                </SidebarItems>
              </div>
            </div>
          </Sidebar>
        </DrawerItems>
      </Drawer>
    </>
  );
}
