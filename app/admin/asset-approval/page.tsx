import { getPendingAssets } from "@/actions/admin-actions";
import { Card, CardContent } from "@/components/ui/card";
import AssetApprovalCard from "./assetApprovalCard";

async function AssetApprovalPage() {
  const pendingAssets = await getPendingAssets();

  if (pendingAssets.length === 0) {
    return (
      <Card className="bg-white">
        <CardContent className="flex flex-col items-center justify-center py-10">
          <p className="text-center text-slate-500 text-lg">
            All assets have been reviewed
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="p-8 mt-10 min-h-screen">
    <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {pendingAssets.map(({ asset, userName }) => (
        <AssetApprovalCard
              key={asset.id}
              assetId={asset.id} 
              title={asset.title}
              description={asset.description ?? ""}
              fileUrl={asset.fileUrl}
              createdAt={asset.createdAt}
              userName={userName ?? "Unknown User"}      />
      ))}
    </div>
    </div>
  );
}

export default AssetApprovalPage;
