import React from 'react'

export const Home = () => {
    const token = localStorage.getItem("token")
    // const user = JSON.parse(localStorage.getItem("user"))
    return (
    <div>
        <h2>Home Page</h2>
        {token ? (
            <>
            <p>User Logged In</p>

          </>
        ) : (
            <p>User Not logged In</p>
        )}
    </div>
  )
}
