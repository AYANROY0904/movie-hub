import { getAllAssets, getAllCatagories, getAllUsersCount } from "@/actions/admin-actions";
import CategoryManager from "@/components/admin/category-manager";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {  Users } from "lucide-react";
async function SettingsPage(){

  const [catagories, totalUser, assets] = await Promise.all([
    getAllCatagories(),
    getAllUsersCount(),
    getAllAssets()
  ])
    return (
        <div className="min-h-screen p-8">
           <div className="mt-10">
            <h2 className="text-2xl font-semibold">Admin Settings</h2>
           </div>
           <div className=" flex gap-6">
        <Card className=" mt-8 w-full max-w-sm bg-yellow-300 shadow-lg">
       <CardHeader>
        <CardTitle className="text-2xl flex gap-2"><Users className="mt-1"/> Total Users</CardTitle>
        <CardDescription>
          All registered users in the platform
        </CardDescription>
      </CardHeader>
      <CardContent className="text-lg">
        {totalUser}
      </CardContent>
      <CardFooter className="flex-col gap-2">

      </CardFooter>
    </Card>
    <Card className="bg-yellow-300 mt-8 w-full max-w-sm shadow-lg">
       <CardHeader>
        <CardTitle className="text-2xl flex gap-2"> <Users className="mt-1"/> Total Assets</CardTitle>
        <CardDescription>
          All uploaded assets in the platform
        </CardDescription>
      </CardHeader>
      <CardContent className="text-lg">
        {assets}
      </CardContent>
      <CardFooter className="flex-col gap-2">

      </CardFooter>
    </Card>
    </div>
    <Card className="bg-yellow-200 mt-10 py-10 shadow-xl">
         <CardHeader>
           < CardTitle>Category Management</CardTitle>
         </CardHeader>
         <CardContent>
            <CategoryManager categories={catagories} />
         </CardContent>
    </Card>
    </div>
    )
}

export default SettingsPage;