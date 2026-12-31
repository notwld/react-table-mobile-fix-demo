"use client";

import { useState } from "react";
import { users, type User } from "@/lib/users";

/**
 * FIXED.
 * Wide screens keep the table. Below 768px each user becomes a card with
 * both actions in view. CSS `display: none` hides the unused layout, which
 * also removes it from the tab order and from screen readers.
 */
export function UsersTableAfter() {
  const [message, setMessage] = useState("");

  return (
    <>
      <div className="after-table-wrap">
        <table className="after-table">
          <caption className="visually-hidden">Team members and available actions</caption>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
              <th scope="col">Last active</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} data-testid="user-row">
                <th scope="row">{user.name}</th>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td><Status value={user.status} /></td>
                <td>{user.lastActive}</td>
                <td><Actions user={user} onSelect={setMessage} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="cards" aria-label="Team members">
        {users.map((user) => (
          <li key={user.id} className="card" data-testid="user-row">
            <div className="card-top">
              <h2>{user.name}</h2>
              <Status value={user.status} />
            </div>
            <p className="card-email">{user.email}</p>
            <dl>
              <div><dt>Role</dt><dd>{user.role}</dd></div>
              <div><dt>Last active</dt><dd>{user.lastActive}</dd></div>
            </dl>
            <Actions user={user} onSelect={setMessage} />
          </li>
        ))}
      </ul>

      <p className="message" role="status">{message}</p>
    </>
  );
}

function Status({ value }: { value: User["status"] }) {
  return <span className={`status status-${value.toLowerCase()}`}>{value}</span>;
}

function Actions({ user, onSelect }: { user: User; onSelect: (message: string) => void }) {
  return (
    <div className="after-actions">
      <button type="button" aria-label={`Edit ${user.name}`} onClick={() => onSelect(`Edit selected: ${user.name}`)}>
        Edit
      </button>
      <button
        type="button"
        className="danger"
        aria-label={`Delete ${user.name}`}
        onClick={() => onSelect(`Delete selected: ${user.name}`)}
      >
        Delete
      </button>
    </div>
  );
}
