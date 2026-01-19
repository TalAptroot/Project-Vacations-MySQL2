import VacationModel from "../../../Models/VacationModel";
//import "./ChartDownload.css";
import { CSVLink } from "react-csv";
import { useState } from "react";
import { Button } from "@mui/material";



interface ChartDownloadProps {
    vacationData: VacationModel[];
}

function ChartDownload(props: ChartDownloadProps): JSX.Element {
    const [csvData, setCSVData] = useState([]);
    const tempData = new Array;
    // Adding titles to the csv file:
    tempData.push(["Destination", "follower Count"])
    // Adding all the vacations data to the csv file
    function downloadCSV(): void{
        props.vacationData.map((v)=>{
            tempData.push([v.destination, v.followersCount])
        })
        // saving the data
        setCSVData(tempData);
    }
    

    return (
        <div className="ChartDownload">
            <CSVLink onClick={downloadCSV} data={csvData} className="removeLinkHref">{<Button variant="contained">Download</Button>}</CSVLink>
        </div>
    );
}

export default ChartDownload;


