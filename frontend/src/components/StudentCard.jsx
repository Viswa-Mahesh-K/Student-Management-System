function StudentCard(props){
    return(
        <div>
            <h2 className="text-lg font-bold">
                {props.Name}
            </h2>
            <p className="text-3xl font-bold">
                {props.roll}
            </p>
        </div>
    )
}
export default StudentCard