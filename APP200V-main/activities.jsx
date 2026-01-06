import React, { useEffect, useState } from "react"; // Imports necessary features from React: useEffect for lifecycle effects, useState for state management.
import { useNavigate } from "react-router-dom"; // Imports useNavigate for redirecting to different routes.
import { supabase } from "../client"; // Imports the configured Supabase client to interact with the database.
import "./style.css"; // Importing CSS styles

const Activities = ({ token }) => { // Defines the Activities component accepting a 'token' prop for authentication.
  const [activities, setActivities] = useState([]); // Initializes 'activities' state as an empty array to store activities data.
  const [error, setError] = useState(null); // Initializes 'error' state to manage any errors that occur.
  const [showModal, setShowModal] = useState(false); // Controls visibility of the modal dialog for adding activities.  (anable or disable the visibility of the activitie box for adding activities)
  const [newActivity, setNewActivity] = useState({ // Stores data for a new activity to be added.
    title: "",
    when: "",
    where: "",
  });
  const [customCreationText, setCustomCreationText] = useState(""); // Holds custom description text for a new activity.
  const [searchQuery, setSearchQuery] = useState(""); // Manages the search query text to filter activities.
  const navigate = useNavigate(); // Initializes navigation function to programmatically change routes.

  useEffect(() => { // Runs once on component mount to fetch activities data.
    async function fetchActivities() { // Async function to retrieve activities from the database.
      try {
        let { data: activities, error } = await supabase // Destructuring response from Supabase
          .from("Activities") // Specifying the table 'Activities'
          .select("*"); // Selecting all fields

        if (error) { // Checking for error
          setError(error.message); // If error, set error message
        } else {

          const currentDateTime = new Date().toISOString(); // Getting current date-time in ISO format(YYYY-MM-DD)
          const filteredActivities = activities // Filtering out past activities and sorting
          .filter(activity => activity.when > currentDateTime) // Filters out activities that have already occurred.
          .sort((a, b) => new Date(a.when) - new Date(b.when)); // Sorts activities by upcoming dates.

          setActivities(filteredActivities); // Setting the filtered and sorted activities
        }
      } catch (error) {
        setError(error.message); // Catch and set error message if there is a problem with the try block
      }
    }

    fetchActivities(); // Calling the fetchActivities function
  }, []); // Empty dependency array, so this effect runs only once after the component mounts

  async function handleAddActivity() { // Asynchronous function to handle adding a new activity
    try {
      const newParticipants = [token.user.user_metadata.full_name]; // Adding the current user's name as a participant
      const localDate = new Date(newActivity.when); // Converting the local date string to a Date object
      const whenUTC = new Date(localDate.getTime() - localDate.getTimezoneOffset() * 60000).toISOString(); // Adjusting the local time to UTC

      const { data, error } = await supabase // Inserting new activity into Supabase and selecting the data back
        .from("Activities")
        .insert([
          {
            title: newActivity.title,
            created_by: token.user.user_metadata.full_name,
            created_at: customCreationText,
            when: whenUTC,
            where: newActivity.where,
            participants: newParticipants,
          },
        ])
        .select("*");

      if (error) {
        setError(error.message); // If error, set error message
      } else {
        setActivities([...activities, data[0]]); // Adding the newly created activity to the existing activities
        setNewActivity({ // Resetting the newActivity state
          title: "",
          when: "",
          where: "",
        });
        setShowModal(false); // Closing the modal
      }
    } catch (error) {
      setError(error.message); // Handles exceptions during activity addition.
    }
  }

  async function handleAddParticipant(activityId) { // Adds or removes a participant from an activity.
    try {
      const currentActivity = activities.find(activity => activity.activity_id === activityId); // Finding the current activity by ID
      const currentParticipants = currentActivity.participants || []; // Getting the current participants, defaulting to empty array if undefined
      const isUserRegistered = currentParticipants.includes(token.user.user_metadata.full_name); // Checking if the user is already registered

      let updatedParticipants;
      if (isUserRegistered) { // If the user is already a participant, remove them
        updatedParticipants = currentParticipants.filter(
          participant => participant !== token.user.user_metadata.full_name
        );
      } else { // If the user is not a participant, add them
        updatedParticipants = [...currentParticipants, token.user.user_metadata.full_name];
      }

      const { data, error } = await supabase // Updating the activity with new participants in Supabase
        .from("Activities")
        .update({ participants: updatedParticipants })
        .eq("activity_id", activityId)
        .select("*");

      if (error) {
        setError(error.message); // If error, set error message
      } else {
        const updatedActivities = activities.map(activity => // Updating the activities array with new participants
          activity.activity_id === activityId ? data[0] : activity
        );
        setActivities(updatedActivities);
      }
    } catch (error) {
      setError(error.message); // Catch and set error message if there is a problem with the try block
    }
  }

  function handleInputChange(event) { // Function to handle input changes in form fields
    const { name, value } = event.target; // Destructuring the name and value from event target
    setNewActivity({
      ...newActivity, // Spreading the existing newActivity
      [name]: value, // Updating the value of the field that was changed
    });
  }

  function handleCreationTextChange(event) { // Function to handle changes to the custom creation text input
    setCustomCreationText(event.target.value); // Setting the customCreationText state
  }

  function handleSearchChange(event) { // Function to handle changes to the search query input
    setSearchQuery(event.target.value); // Setting the searchQuery state
  }

  function handleLogout() { // Function to handle user logout
    sessionStorage.removeItem("token"); // Removing the token from sessionStorage
    navigate("/"); // Navigating to the root path
  }

  function handleChat() { // Function to navigate to the Chat route
    navigate('/Chat');
  }

  function handleActivities() { // Function to navigate to the Activities route
    navigate('/Activities');
  }

  function handleAbout() { // Function to navigate to the About route
    navigate('/About');
  }

  function handleHomepage() { // Function to navigate to the homepage
    navigate('/homepage');
  }

  function handleProfile() { // Function to navigate to the Profiles route
    navigate('/Profiles');
  }

  const filteredActivities = activities.filter(activity => // Filtering activities based on search query
    activity.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return ( // JSX to render  (this part of the code is the JSX to be returned and rendered by the React component.)
    <div className="main-content"> // Main content div
      <div className="content"> // Content div
        <h1>Activities</h1> // Heading
        <input // Search input
          type="text"
          placeholder="Search activities..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
        {error ? ( // Conditional rendering based on error state (Conditional rendering in React means that your component can display different elements or content based on certain conditions.)
          <div>Error: {error}</div>
        ) : (
          <table> // Table of activities
            <thead>
              <tr>
                <th className="table-header">Title</th> // Column headers
                <th className="table-header">Created By</th>
                <th className="table-header">Description</th>
                <th className="table-header">When</th>
                <th className="table-header">Where</th>
                <th className="table-header">Participants</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredActivities.map(activity => ( // Mapping over filtered activities for table rows
                <tr key={activity.activity_id}>
                  <td>{activity.title}</td> // Data cells for activity details
                  <td>{activity.created_by}</td>
                  <td>{activity.created_at}</td>
                  <td>{new Date(activity.when).toLocaleString()}</td>
                  <td>{activity.where}</td>
                  <td>
                    <ul> // List of participants
                      {activity.participants &&
                        activity.participants.map((participant, index) => (
                          <li key={index}>{participant}</li>
                        ))}
                    </ul>
                  </td>
                  <td className="actions">
                    <button onClick={() => handleAddParticipant(activity.activity_id)}> // Button to add or remove participation
                      {activity.participants &&
                      activity.participants.includes(token.user.user_metadata.full_name)
                        ? "Remove Me"
                        : "Join"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="buttons"> // Buttons for navigation and actions
          <button onClick={() => setShowModal(true)}>Add Activity</button>
          <button onClick={handleHomepage}>🏠 Homepage</button>
          <button onClick={handleProfile}>👥 Profiles</button>
          <button onClick={handleChat}>💬 Chat</button>
          <button onClick={handleActivities}>🎭 Activities</button>
          <button onClick={handleAbout}>❓ About</button>
          <button onClick={handleLogout}>🔒 Logout</button>
        </div>
      </div>

      {showModal && ( // Conditional rendering of modal for adding a new activity
        <div className="modal">
          <div className="modal-content">
            <h2>Add New Activity</h2> // Modal content and form
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={newActivity.title}
              onChange={handleInputChange}
            />
            <label htmlFor="when">When</label>
            <input
              type="datetime-local"
              id="when"
              name="when"
              value={newActivity.when}
              onChange={handleInputChange}
            />
            <label htmlFor="where">Where</label>
            <input
              type="text"
              id="where"
              name="where"
              value={newActivity.where}
              onChange={handleInputChange}
            />
            <label htmlFor="customCreationText">Description</label>
            <input
              type="text"
              id="customCreationText"
              name="customCreationText"
              value={customCreationText}
              onChange={handleCreationTextChange}
            />
            <button onClick={handleAddActivity}>Add Activity</button> // Button to submit new activity
            <button onClick={() => setShowModal(false)}>Cancel</button> // Button to close the modal
          </div>
        </div>
      )}
    </div>
  );
};

export default Activities; // Exporting the Activities component for use in other parts of the app
