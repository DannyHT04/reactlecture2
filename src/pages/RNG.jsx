import { NavBar } from "@/components/NavBar"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
export const RNG = () => {

    const [name, setName] = useState(""); // string data type
    const [people, setPeople] = useState([]); // array
    const [selectedPerson, setSelectedPerson] = useState("");
    const [groupAmount, setGroupAmount] = useState(0);
    const [groups, setGroups] = useState([]);

    useEffect(() => {
        // code goes here
        const storedPeople = localStorage.getItem("people");
        const parsedPeople = JSON.parse(storedPeople);
        if (parsedPeople != null) {
            setPeople(parsedPeople);
        }

    }, [])

    // useEffect(() => {
    //     // code goes here
    //     console.log("Runs after every render")


    // })
    // useEffect(() => {
    //     // code goes here
    //     console.log("Runs every time name changes")


    // },[name])

    const AddPerson = () => {
        if (name.trim() == "") return;
        setPeople([...people, name.trim()]);
        setName("");
        console.log(people)
        localStorage.setItem("people", JSON.stringify([...people, name.trim()]))
    }

    const RemovePerson = (index) => {
        const storedPeople = JSON.parse(localStorage.getItem("people"));
        storedPeople.splice(index, 1);
        localStorage.setItem("people", JSON.stringify([...storedPeople]));
        setPeople(storedPeople);
    }

    const RandomPerson = () => {
        if (people.length == 0) return;

        // randomizer getting a random number bewteen 0 and the length of our array
        let randomNum = Math.floor(Math.random() * people.length);
        setSelectedPerson(people[randomNum]);
        //                 0    1    2
        // let animals = [dog, cat, bat]
        // animals[2]
        // animals.length  3


    }

    const GenerateGroups = () => {
        if(groupAmount <= 0) return;

        let shuffledArray = [...people]; // create copy of the array
        shuffledArray.sort(() => 0.5 - Math.random()); // shuffling the array
        console.log(shuffledArray)
       
        const newGroups = Array.from({length: groupAmount}, () => []);
        console.log("empty groups", newGroups);

        shuffledArray.forEach((person, i) => {
            const groupIndex = i % groupAmount;
            newGroups[groupIndex].push(person)
        })

        console.log(newGroups);
        setGroups(newGroups);
        

    }

    return (
        <>
            <NavBar />
            <h1 className="text-2xl font-bold mb-4"> Random Number Generator</h1>
            <Input onChange={(e) => {
                //   console.log(e.target.value)
                setName(e.target.value)

            }}
                type="text"
                placeholder="Enter in name"
                value={name}
            />
            <Button onClick={AddPerson} > Add name </Button>
            {
                people.length > 0 ? (
                    <div className="mt-4">
                        <h2>People List:</h2>
                        <ul className="pl-5">
                            {
                                people.map((person, index) => (
                                    <li key={index} onClick={() => {
                                        RemovePerson(index)
                                    }} className="mb-1 cursor-pointer">{person}</li>
                                ))
                            }
                        </ul>
                    </div>
                ) : (<p className="mt-4">No people added yet</p>)
            }
            <Button className="mt-4" onClick={() => {
                RandomPerson();
            }}>Random name</Button>

            <p>How many groups?</p>
            <p>Groups: {groupAmount}  </p>
            <Slider
                defaultValue ={[0]}
                max={people.length}
                step={1}
                onValueChange = {(e) => {
                    console.log(e)
                    setGroupAmount(e[0])
                }}
                
            />
            <Button onClick={GenerateGroups} className="my-5">Generate groups</Button>

            <p>Random Person: {selectedPerson}</p>
            {/* ---------------- */}

            {
                groups.length > 0 && (
                    <div className="grid grid-cols-1 gap-4">
                        {
                            groups.map((group, i) => (
                                <Card key={i} className="shadow-md">
                                    <CardHeader>
                                        <CardTitle>Group {i + 1}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        {
                                            group.length > 0 ? (
                                                <ul>
                                                    {
                                                        group.map((person, j) => (
                                                            <li key={j}> {person} </li>
                                                        ))
                                                    }
                                                </ul>
                                            ) : (
                                                <p className="text-gray-500">No members</p>
                                            )
                                        }
                                    </CardContent>
                                </Card>
                            ))
                        }

                    </div>
                )
            }

        </>
    )
}