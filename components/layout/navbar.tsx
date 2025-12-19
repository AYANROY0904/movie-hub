"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { signOut, useSession } from "@/lib/auth-client";


export default function Navbar() {
  const pathName = usePathname();
  const isLoginPage: boolean = pathName === "/login";
  if (isLoginPage) return null;

  const handleLogout = async () => {
    await signOut({

    });

  }

  const { data: session, isPending } = useSession();
  const user = session?.user
  const isAdminUser = user?.role === "admin"
  return (
    <div className="sticky top-0 z-50 bg-ring navbar bg-base-100 shadow-sm">

      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">MovieHub</Link>
      </div>
      <div className="pr-150 flex-1">
        {
        !isPending && user && !isAdminUser && (
          <>
          <Link href="/gallery" className="btn btn-ghost text-lg">Gallery</Link>
           <Link href="/dashboard/assets" className="btn btn-ghost text-lg">Assets</Link>
              <Link href="/dashboard/purchases" className="btn btn-ghost text-lg">My Purchases</Link>
          </>
        )}
        {
        !isPending && user && isAdminUser && (
          <>
          <Link href="/gallery" className="btn btn-ghost text-lg">Gallery</Link>
          <Link href="/admin/asset-approval" className="btn btn-ghost text-lg">Asset Approval</Link>
          <Link href="/admin/settings" className="btn btn-ghost text-lg">Settings</Link>

          </>
        )}
        
     </div>


      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Search"
          className=" bg-input input input-bordered w-24 md:w-auto"
        />

        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full ">
              <img
                alt={user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                //src={user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              />
            </div>
          </div>

          <ul
            tabIndex={-1}
            className="menu bg-ring menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a className="justify-between">
                Profile
                <span className="badge bg-ring">New</span>
              </a>
            </li>
            <li><a>Settings</a></li>
            <li>
              <Link href="/login"><Button variant="ghost" onClick={handleLogout}>Logout</Button></Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
