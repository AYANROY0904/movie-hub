//"use client"

import { auth } from "@/lib/auth";
import AssetCard from "./assetCard";
import { headers } from "next/headers";
import { getUserAssets } from "@/actions/dashboard-action";

async function AssetsSection() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  const assets = await getUserAssets(session.user.id);

  return (
    <div className="grid grid-cols-4 gap-30">
      {assets.map((asset: any) => (
        <AssetCard
          key={asset.id}
          title={asset.title}
          description={asset.description}
          fileUrl={asset.fileUrl}
          isApproved={asset.isApproved}
          createdAt={asset.createdAt}
        />
      ))}
    </div>
  );
}

export default AssetsSection;
