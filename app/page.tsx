import AnimalSearch from "./components/AnimalSearch";
export default function Home() {
  // const { session } = useContext(AuthContext);

  return (
    <div className="flex">
      <h1>ZOO APP HERE!</h1>
      <AnimalSearch></AnimalSearch>
      
    </div>
  );
}
