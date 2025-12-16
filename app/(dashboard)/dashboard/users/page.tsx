import Link from 'next/link'
import React from 'react'

const users = [
  { name: 'User 1' },
  { name: 'User 2' },
  { name: 'User 3' },
  { name: 'User 4' },
]

function UserPage() {
  return (
    <div>
      <ul>
        {users.map((user) => (
          <h1>
            <li key={user.name}>
              <Link rel="stylesheet" href={`/dashboard/users/${user.name}`}>
                {user.name}
              </Link>
            </li>
          </h1>
        ))}
      </ul>
    </div>
  )
}

export default UserPage
