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
import Xtscancodes from "novnc/core/input/xtscancodes";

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
                </CardAction>

                <CardAction>
                    <Button>Drive Backwards</Button>
                    <Input type={"number"}></Input>
                </CardAction>

                <CardAction>
                    <Button>Rotate</Button>
                    <Input type={"number"}></Input>
                </CardAction>

                <CardAction>
                    <Button>Rotate and Drive</Button>
                    <Input type={"number"}></Input>
                    <Input type={"number"}></Input>
                </CardAction>

                <CardAction>
                    <Button>Face Bearing</Button>
                    <Input type={"number"}></Input>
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
                    <Input type={"number"}></Input>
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
                    <Input type={"number"}></Input>
                    <Input type={"number"}></Input>
                </CardAction>

                <CardAction>
                    <Button>EFF Open</Button>
                    <Input type={"number"}></Input>
                </CardAction>

                <CardAction>
                    <Button>EFF Close</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Report</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Pickup</Button>
                    {/*Some kind of input for location*/}
                </CardAction>

                <CardAction>
                    <Button>EFF Squeeze</Button>
                </CardAction>

                <CardAction>
                    <Button>EFF Set Down</Button>
                    {/*Some kind of input for location*/}
                </CardAction>

                <CardAction>
                    <Button>EFF Press Marked Button</Button>
                    <Input type={"number"}></Input>
                    <Input type={"number"}></Input>
                </CardAction>
            </Card>
        </>
    )
}

export default Automation;