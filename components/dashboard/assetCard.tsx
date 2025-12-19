import { Badge } from "@/components/ui/badge";

type AssetCardProps = {
    title: string;
    description: string;
    fileUrl: string;
    isApproved: string;
    createdAt: Date;
};

function AssetCard(props: AssetCardProps) {
    const status = props.isApproved.toLowerCase();

    return (
        <div className="card bg-white w-96 shadow-sm">
            <div className="relative w-full aspect-[3/2] rounded-sm overflow-hidden">
                <Badge
                    variant="secondary"
                    className={`absolute top-2 right-2 z-10 text-white h-6 min-w-20 rounded-lg
                        ${status === "approved"
                            ? "bg-green-500"
                            : status === "rejected"
                                ? "bg-red-500"
                                : "bg-yellow-500"
                        }`}
                >
                    {status.toUpperCase()}
                </Badge>

                <img
                    src={props.fileUrl}
                    alt={props.title}
                    className="absolute inset-0 h-full w-full object-fill"
                />

            </div>

            <div className="card-body bg-white text-black">
                <h2 className="card-title">{props.title}</h2>
                <p>{props.description}</p>

                <p className="text-sm text-gray-500">
                    {new Date(props.createdAt).toDateString()}
                </p>
            </div>
        </div>
    );
}

export default AssetCard;
