export default function CardScheduleDestination({
date,
price,
}: {
date: string;
price: string;
}) {
return (
    <div className="flex flex-col justify-center items-center border border-gray-300 w-40 p-4 rounded-lg">
    <button>
        <p className="text-gray-500 text-[14px]">{date}</p>
        <p className="font-bold">IDR {price}</p>
    </button>
    </div>
);
}