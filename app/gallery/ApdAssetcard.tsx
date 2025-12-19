
type AssetCardProps = {
    title: string;
    description: string;
    fileUrl: string;
    createdAt: Date;
};

function ApprovedAssetCard(props: AssetCardProps) {


    return (
        <div className="card bg-white  shadow-sm">
            <div className="relative w-full aspect-[3/2] rounded-sm overflow-hidden">

                <img
                    src={props.fileUrl}
                    alt={props.title}
                    className="absolute inset-0 h-full w-full object-fill"
                />

            </div>

            <div className="card-body bg-white text-black ">
                <h2 className="card-title">{props.title}</h2>
                <p>{props.description}</p>

                <p className="text-sm text-gray-500 -mt-100">
                    {new Date(props.createdAt).toDateString()}
                </p>
            </div>
        </div>
    );
}


export default ApprovedAssetCard;