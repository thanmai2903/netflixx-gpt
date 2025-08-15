import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/firebase";
import { useSelector } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { LOGO, SUPPORTED_LANGUAGES } from "../utils/constants";
import { addUser, removeUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { USER_AVATAR } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";
import { useState } from "react";
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const [showDropdown, setShowDropDown] = useState(false);
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        //signout successful.
      })
      .catch((error) => {
        //An error happened
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        //if user signed in / login then this will be executed
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        navigate("/browse");
      } else {
        //if user logged out / signed out the this will be executed
        dispatch(removeUser());
        navigate("/");
      }
    });
    //unsubscribe when component unmounts
    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    //Toggle GPT Search
    dispatch(toggleGptSearchView());
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  return (
    <div className="absolute px-6 py-2 bg-gradient-to-b from-black flex flex-col md:flex-row justify-between items-center z-10 w-screen">
      <img className="w-44 rounded-3xl mx-auto md:mx-0" src={LOGO} alt="logo" />

      {user && (
        <div className="flex items-center relative p-2">
          {showGptSearch && (
            <select
              className="rounded text-white px-3 m-2 bg-gray-600"
              onChange={handleLanguageChange}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}

          <button
            className="py-2 px-4 ml-6 text-xs md:text-sm bg-purple-800 text-white rounded-lg mx-4"
            onClick={handleGptSearchClick}
          >
            {showGptSearch ? "Homepage" : "GPT Search"}
          </button>

          <img
            className="w-9 h-9 md:w-11 md:h-11 rounded-full cursor-pointer"
            src={USER_AVATAR}
            alt="user-avatar"
            onClick={() => setShowDropDown(!showDropdown)}
          />

          {showDropdown && (
            <div className="absolute top-14 right-0 bg-gray-800 rounded-lg shadow-lg p-2 z-20">
              <button
                onClick={handleSignOut}
                className="text-sm text-white hover:underline"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Header;
