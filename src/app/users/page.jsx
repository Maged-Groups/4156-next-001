import users from "@/data/users"

import UserCard from "@/components/UserCard"

export default function UsersPage() {
    return (
        <div className="flex flex-wrap gap-3 justify-between p-3">
            {
                users.map(user => <UserCard
                    gender={user.gender}
                    phone={user.phone}
                    photo={user.image}
                    fullName={`${user.firstName} ${user.maidenName} ${user.lastName}`}
                    blood={user.bloodGroup}
                    key={user.id} />)
            }
        </div>
    )
}
