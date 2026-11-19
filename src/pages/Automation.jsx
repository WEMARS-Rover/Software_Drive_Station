import { Button } from "../components/ui/button.jsx"

function Automation(){
    return(
        <>
            {/*Regular buttons*/}
            <div>
                <Button>Store Home</Button>
                <Button>Drive Forward</Button>
                <Button>Drive Backwards</Button>
                <Button>Rotate</Button>
                <Button>Rotate and Drive</Button>
                <Button>Face Bearing</Button>
                <Button>Report Bearing</Button>
                <Button>Report GNSS</Button>
                <Button>Drive to Waypoint</Button>
                <Button>Drive to Marked Waypoint</Button>
                <Button>Read and Store Markers</Button>
                <Button>Retrieve Markers</Button>
            </div>
            <br/>
            {/*End effector buttons*/}
            <div >
                <Button>EFF Max Height</Button>
                <Button>EFF Min Height</Button>
                <Button>EFF Position</Button>
                <Button>EFF Open</Button>
                <Button>EFF Close</Button>
                <Button>EFF Report</Button>
                <Button>EFF Pickup</Button>
                <Button>EFF Squeeze</Button>
                <Button>EFF Set Down</Button>
                <Button>EFF Press Marked Button</Button>
            </div>
        </>
    )
}

export default Automation;