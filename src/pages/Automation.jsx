import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../components/ui/card.jsx";
import { Label } from "../components/ui/label.jsx";

function Automation(){
    return(
        <>
            {/*Regular buttons*/}
            <Card>
                <CardHeader>
                    <CardTitle>Navigation</CardTitle>
                </CardHeader>

                <CardAction>
                    <Button>Store Home</Button>
                </CardAction>

                <CardAction>
                    <Button>Drive Forward</Button>
                    <Input type={"number"}></Input>
                    meters
                </CardAction>

                <CardAction>
                    <Button>Drive Backwards</Button>
                    <Input type={"number"}></Input>
                    meters
                </CardAction>

                <CardAction>
                    <Button>Rotate</Button>
                    <Input type={"number"}></Input>
                    degrees
                </CardAction>

                <CardAction>
                    <Button>Rotate and Drive</Button>
                    <Input type={"number"}></Input> meters
                    <Input type={"number"}></Input> degrees
                </CardAction>

                <CardAction>
                    <Button>Face Bearing</Button>
                    <Input type={"number"}></Input> degrees
                </CardAction>

                <CardAction>
                    <Button>Report Bearing</Button>
                </CardAction>

                <CardAction>
                    <Button>Report GNSS</Button>
                </CardAction>

                <CardAction>
                    <Button>Drive to Waypoint</Button>
                    {/*I don't actually know whether GNSS coords are a number*/}
                    <Input type={"number"}></Input> GNSS coordinates
                </CardAction>

                <CardAction>
                    <Button>Drive to Marked Waypoint</Button>
                </CardAction>

                <CardAction>
                    <Button>Read and Store Markers</Button>
                </CardAction>

                <CardAction>
                    <Button>Retrieve Markers</Button>
                </CardAction>
            </Card>
            <br/>
            {/*End effector buttons*/}
            <Card>
                <CardHeader>
                    <CardTitle>End Effector</CardTitle>
                </CardHeader>

                <CardAction>
                    <Button>EFF Max Height</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Min Height</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Position</Button>
                    <Input type={"number"}></Input> height above ground
                    <Input type={"number"}></Input> distance from rover
                </CardAction>

                <CardAction>
                    <Button>EFF Open</Button>
                    <Input type={"number"}></Input> cm
                </CardAction>

                <CardAction>
                    <Button>EFF Close</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Report</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Pickup</Button>
                    <Input type={"number"}></Input> height above ground
                    <Input type={"number"}></Input> distance from rover
                </CardAction>

                <CardAction>
                    <Button>EFF Squeeze</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Set Down</Button>
                    <Input type={"number"}></Input> height above ground
                    <Input type={"number"}></Input> distance from rover
                </CardAction>

                <CardAction>
                    <Button>EFF Press Marked Button</Button>
                    <Input type={"number"}></Input> Aruco marker 1
                    <Input type={"number"}></Input> Aruco marker 2
                </CardAction>
            </Card>
        </>
    )
}

export default Automation;