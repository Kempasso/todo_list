const itemsArray:{sosal: string, id: number}[] = [
    {sosal: "Da", id: 10},
    {sosal: "lizat", id: 11}
]

const List = () => {

    return (
        <>
            <ul>
                {itemsArray.map((item: any) =>
                <li key={item.id}>{item.sosal}</li>
                )}
            </ul>
        </>
    )
}

export default List