"use client";

import { useState } from "react";
import { users } from "@/lib/users";

/**
 * BROKEN ON PURPOSE.
 * The table is always at least 920px wide and its wrapper uses
 * `overflow: hidden`, so on a phone the Actions column is cut off and
 * there is no way to scroll to it.
 */
export function UsersTableBefore() {
  const [message, setMessage] = useState("");

  return (
    <>
      <div className="before-wrap">
        <table className="before-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last active</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} data-testid="user-row">
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td><span className={`status status-${user.status.toLowerCase()}`}>{user.status}</span></td>
                <td>{user.lastActive}</td>
                <td>
                  <div className="before-actions">
                    <button onClick={() => setMessage(`Edit selected: ${user.name}`)}>Edit</button>
                    <button className="danger" onClick={() => setMessage(`Delete selected: ${user.name}`)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="message" role="status">{message}</p>
    </>
  );
}
