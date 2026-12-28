export default function UserCard (props){
    console.log('data', props)
    return(
        <div className="w-full max-w-sm rounded-md p-4 shadow-md border border-gray-100">
            <h2 className="text-center uppercase font-black text-sky-700">{props.fullName}</h2>

            <div className="flex justify-center">
                <img src={props.photo} alt="" />
            </div>

            <div className="flex gap-3 border-b mb-4">
                <span className="font-bold">Gender</span>
                <span className="">{props.gender}</span>
            </div>

            <div className="flex gap-3 border-b mb-4">
                <span className="font-bold">phone</span>
                <span className="">{props.phone}</span>
            </div>

            <div className="flex gap-3 border-b mb-4">
                <span className="font-bold">Blood Group</span>
                <span className="">{props.blood}</span>
            </div>

            <div className="flex gap-3 border-b mb-4">
                <span className="font-bold">address</span>
                <span className="">25 the street, Alexandria, Egypt</span>
            </div>
        </div>

    )
}