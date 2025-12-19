import { getCatagories, getUserAssets } from "@/actions/dashboard-action";
import AssetsSection from "@/components/dashboard/asset-grid";
import { UploadAsset } from "@/components/dashboard/uploadAsset";
import { auth } from "@/lib/auth";
import { log } from "console";
import { headers } from "next/headers";

async function AssetsPage(){
      const session = await auth.api.getSession({
    headers: await headers(),
  });
    if (!session?.user) {
    throw new Error("Unauthorized");
  }

    const [categories, assets]= await Promise.all([getCatagories(),getUserAssets(session?.user?.id)]);
    console.log(assets,"assets");
    return (
        <div className="min-h-screen cointainer p-10 mx-auto">
            <div className=" flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">My assets</h1>
                <UploadAsset categories={categories || []}/>
            </div>
            <AssetsSection />
        </div>
    )
}

export default AssetsPage;