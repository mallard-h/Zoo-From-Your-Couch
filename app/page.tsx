import AnimalSearch from "./components/AnimalSearch";
import ZooAnimals from "./components/ZooAnimals";
export default function Home() {
  // const { session } = useContext(AuthContext);

  return (
    <div className="flex flex-col">
      <h1>ZOO APP HERE!</h1>
      <ZooAnimals />
      <AnimalSearch></AnimalSearch>
      
    </div>
  );
}
