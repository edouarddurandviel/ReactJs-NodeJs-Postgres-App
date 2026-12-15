import { SpinnerLoaderCircle, Spinners } from "./styles"


const Index = ({content}: SpinnerProps) => {
    // TODO add configuration values and maybe some loading status text...
    return (
        <Spinners>
            <SpinnerLoaderCircle /> {content}
        </Spinners>
    )
}

interface SpinnerProps {
    content: string
}

export default Index