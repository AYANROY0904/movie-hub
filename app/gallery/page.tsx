import { getPublicAssets } from "@/actions/dashboard-action";
import ApprovedAssetCard from "./ApdAssetcard";


async function GalleryPage(){
    const approvedasset= await getPublicAssets();
    return (
        <div className="min-h-screen grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 p-8 mt-10">
            {approvedasset.map((asset) => (
                <ApprovedAssetCard
                    key={asset.id}
                    title={asset.title}
                    description={asset.description ?? ""}
                    fileUrl={asset.fileUrl}
                    createdAt={asset.createdAt}
                />
            ))}
            </div>
    )
}

export default GalleryPage;