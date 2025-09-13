import "./Home.css";
import { HomeComponent } from "@components/features/HomeComponent/HomeComponent";
import { TarotComponent } from "@components/features/TarotComponent/TarotComponent";
import { ServicesComponent } from "@components/features/ServicesComponent/ServicesComponent";
import { VisionComponent } from "@components/features/VisionComponent/VisionComponent";
import { DatesComponent } from "@components/features/DatesComponent/DatesComponent";
import { InvocationComponent } from "@components/features/InvocationComponent/InvocationComponent";

export const Home = ()=> {
    const handleClick = ()=> {
        const a = document.createElement("a");
        a.href = "#invocanos";
        a.click();
    }

    return (
        <div className="home__container">
            <HomeComponent handleClick={handleClick}/>
            <TarotComponent />
            <ServicesComponent handleClick={handleClick}/>
            <VisionComponent />
            <DatesComponent handleClick={handleClick}/>
            <InvocationComponent />
        </div>
    )
}