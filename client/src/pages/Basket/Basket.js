                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {basket.items.map((item, index) => (
                <tr key={item._id || index}>
                  <td>
                    <img
                      src={item.img ? `${API_URL}/static/${item.img}` : "/logo192.png"}
                      alt={item.name}
                      style={{ width: 50, height: 50, objectFit: "cover" }}
                    />
                  </td>
