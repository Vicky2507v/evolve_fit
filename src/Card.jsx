// This is components, it always starts with Capital Latter
import profileData from "./data/profileData.json";
export const ProfileCard = () => {
    
    return (
        
        <div className="divContainer">
            
            {/* key is necessary */}

            {profileData.map((person) => (
                <fieldset key={person.id} className="container">
                    <img src={person.image} alt={person.name} width={300} height={200} /><br></br>
                    <b>Name: </b> {person.name}  <br></br>
                    <b>Role: </b> {person.role}<br></br>
                    <b>Summary: </b> {person.description}<br></br>
                    <a href={person.contact} target="_blank" rel="noopener noreferrer">
                        <button>Contact </button><br></br>
                    </a>
                </fieldset>
            ))}

        </div>

    );
};

export default ProfileCard;