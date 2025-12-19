import { getApprovedAssets, getRejectedAssets } from "@/actions/admin-actions";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

type AssetCardProps = {
    title: string;
    description: string;
    fileUrl: string;
    createdAt: Date;
    userName: string;
    assetId: string;
};

function AssetApprovalCard(props: AssetCardProps) {
    return (
        <div className="card bg-white w-full max-w-sm shadow-sm">
            <div className="relative w-full aspect-[3/2] overflow-hidden rounded-t-lg">
                <img
                    src={props.fileUrl}
                    alt={props.title}
                    className="absolute inset-0 h-full w-full object-cover"
                />
            </div>
            <div className="card-body text-black flex flex-col gap-3">
                <h2 className="card-title text-lg">{props.title}</h2>
                <p className="text-sm text-gray-700">
                    {props.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{new Date(props.createdAt).toDateString()}</span>

                    <span className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {props.userName}
                    </span>
                </div>

                <div className="flex gap-4 pt-2">
                    <form
                        action={async () => {
                            "use server"
                            await getApprovedAssets(props.assetId)
                        }}
                    >
                        <Button className="flex-1">
                            Approve
                        </Button>
                    </form>
                    <form
                        action={async () => {
                            "use server"
                            await getRejectedAssets(props.assetId)
                        }}
                    >
                        <Button variant="destructive" className="flex-1">
                            Reject
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AssetApprovalCard;
