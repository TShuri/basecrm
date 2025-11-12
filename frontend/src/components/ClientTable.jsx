export default function ClientTable({ clients, onSelect, onDelete }) {
    return (
        <table className="table table-striped">
            <thead>
                <tr>
                    <th>Имя</th>
                    <th>Email</th>
                    <th>Телефон</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
                {clients.map(c => (
                    <tr key={c.id}>
                        <td>{c.name}</td>
                        <td>{c.email}</td>
                        <td>{c.phone}</td>
                        <td>{c.status}</td>
                        <td>
                            <button className="btn btn-info btn-sm me-1" onClick={() => onSelect(c)}>Подробнее</button>
                            <button className="btn btn-danger btn-sm me-1" onClick={() => onDelete(c.id)}>Удалить</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
