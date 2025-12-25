import React, { useEffect, useRef, useState } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import ProfileField from '../../components/Fields/ProfileField';
import Modal from '../../components/layouts/Modal';
import Input from '../../components/Inputs/Input';
import toast from 'react-hot-toast';
import Loader from '../../components/Loader/Loader';
import { validateEmail } from '../../utils/helper';
import uploadImage from '../../utils/uploadImage';

const UserProfile = () => {
  const[user, setUser] = useState(null);
  const[isUserChanged, setIsUserChanged] = useState(false);
  const[error, setError] = useState("");

  const[tempData, setTempData] = useState("");

  const[image, setImage] = useState(null); // stores raw image. will be used to upload to database
  const[profilePic, setProfilePic] = useState(""); // stores preview url to temporarily show image while window is open
  const[isUploading, setIsUploading] = useState(false); // to change button

  const[name, setName] = useState("");
  const[isNameChanged, setIsNameChanged] = useState(false); // to open modal

  const[email, setEmail] = useState("");
  const[isEmailChanged, setIsEmailChanged] = useState(false); // to open modal

  const[password, setPassword] = useState("");
  const[confirmPassword, setConfirmPassword] = useState("");
  const[isPasswordChanged, setIsPasswordChanged] = useState(false); // to open modal

  const inputRef = useRef(null);
  const[loading ,setLoading] = useState(false);

  const getUser = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.AUTH.GET_PROFILE);
      if(response) {
        setUser(response.data);
      }
    } catch (error) {
      console.error("User does not exist", error);
    }
  };

  const handleUpdateImageClick = () => {
    setIsUploading(true);
    inputRef.current.click();

    const onWindowFocus = () => {
      setIsUploading(false);
      window.removeEventListener("focus", onWindowFocus); // event listener to focus on main page after file dialog is closed 
    };

    window.addEventListener("focus", onWindowFocus);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if(file) {
      setImage(file);
      const url = URL.createObjectURL(file);
      setProfilePic(url);
      setIsUserChanged(true);
    }
  };

  const handleRemoveImage = () => {
    setProfilePic(null);
  };

  const handleUpdateNameClick = () => {  // to open name change modal
    setIsNameChanged(true);
  };

  const handleUpdateEmailClick = () => {
    setIsEmailChanged(true);
  };

  const handleUpdatePasswordClick = () => {
    setIsPasswordChanged(true);
  };
  
  const handleUserDataChange = (setData, setIsModalOpen) => { // a setter function of a variable can be passed to update that variable
    if(!tempData){
      toast.error("Field should not be empty");
      return;
    }
    setData(tempData);
    setTempData(null); // set to null after setting field to use for other field
    setIsModalOpen(false);
    setIsUserChanged(true);
  };

  const updatePassword = async () => {
    if(!password){
      toast.error("Password cannot be empty");
      return;
    }

    if(password != confirmPassword){
      toast.error("Passwords do not match");
      return;
    }

    const updatedUser = {...user, password: password};

    try {
      const response = await axiosInstance.put(API_PATHS.USERS.UPDATE_PASSWORD, {
        ...updatedUser,
      });
      setIsPasswordChanged(false);
      toast.success("Password updated");
    } catch (error) {
      toast.error("Could not update password, Please try again");
      console.error("Could not update password, Please try again", error);
    }

    setPassword("");
    setConfirmPassword("");
  };
  
  // updates user profile in database
  const handleUserSave = async () => {
    setLoading(true);
    let profileImageUrl = '';

    try {
      // upload image if present
      if(image){
        const uploadImageResponse = await uploadImage(image);
        profileImageUrl = uploadImageResponse.imageUrl || "";
        await axiosInstance.put(API_PATHS.USERS.UPDATE_PROFILE_PIC, {
          profileImageUrl,
        });
      }

      let updatedUser = { ...user };
      if(name || email){
        const response = await axiosInstance.put(API_PATHS.USERS.UPDATE_USER_INFO, {
          name,
          email,
        });
        // Update local user state with new name/email
        updatedUser = {
          ...updatedUser,
          ...(name && { name }),
          ...(email && { email })
        };
        setUser(updatedUser);
        setName("");
        setEmail("");
      }

      toast.success("Profile Updated successfully");
    } catch (error) {
      console.error("Error updating profile, Try again", error);
      toast.error("Error updating profile, Try again");
    } finally {
      setLoading(false);
    }
  };

  // get user info when page loads
  useEffect(() => {
    getUser();
  
    return () => {}   
  }, []);

  return (
    <DashboardLayout activeMenu="Profile">
      <div className="bg-white mt-4 pl-4">
        <div className="pt-8 bg-white">
          <h1 className="text-xl md:text-xl font-medium ml-4">Profile</h1>

          <div className="flex flex-col justify-center items-center">
            <div className="relative mt-10 mb-3 group w-36 h-36">
              {/* Profile Image */}
              <img
                src={profilePic || user?.profileImageUrl || "/default-avatar.png"}
                alt="profile-pic"
                className="w-full h-full object-cover rounded-full shadow-md"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center space-y-2 z-10">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg shadow transition cursor-pointer"
                  type="button"
                  onClick={handleUpdateImageClick}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Update
                </button>
                <button
                  className="flex items-center gap-1 text-sm font-medium text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg shadow transition cursor-pointer"
                  type="button"
                  onClick={handleRemoveImage}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>

            {/* Optional Uploading Indicator */}
            {isUploading && (
              <p className="text-gray-500 text-sm mt-2">Uploading...</p>
            )}

            {/* Hidden File Input */}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={inputRef}
              onChange={handleImageChange}
            />
          </div>

          <div className="grid grid-cols-1">
            <div className="mt-5 grid grid-cols-2 gap-3 max-[778px]:grid-cols-1">
              <ProfileField
                label="Name"
                value={name || user?.name}
                onUpdateClick={handleUpdateNameClick}
              />

              <ProfileField
                label="Email"
                value={email || user?.email}
                onUpdateClick={handleUpdateEmailClick}
              />

              <ProfileField
                label="Role"
                value={user?.role}
                update={false}
              />
            </div>
            <div className="flex items-center px-4 mt-5">
              <button
                type="button"
                className="flex items-center justify-center text-white rounded-lg bg-blue-600 px-4 py-2 cursor-pointer"
                onClick={handleUpdatePasswordClick}
              >
                change password
              </button>
            </div>
          </div>

          {isUserChanged && (
            <div className="mt-7 flex">
              <div className="ml-auto mr-7 justify-end">
                <button
                  className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 cursor-pointer"
                  type="button"
                  onClick={handleUserSave}
                >
                  save 
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* for name */}
      <Modal 
        title="Change Name"
        isOpen={isNameChanged}
        onClose={() => setIsNameChanged(false)}
      >
        <Input
          label="New name"
          value={tempData}
          placeholder="New name"
          type="text"
          onChange={({ target }) => setTempData(target.value)}
        />
        <div className="flex justify-end gap-4 pt-4">
          <button className="card-btn" onClick={() => setIsNameChanged(false)}>
              CANCEL
          </button>
          <button className="card-btn-fill" onClick={() => handleUserDataChange(setName, setIsNameChanged)}>
              DONE
          </button>
        </div>
      </Modal>

      {/* for email */}
      <Modal 
        title="Change Email"
        isOpen={isEmailChanged}
        onClose={() => setIsEmailChanged(false)}
      >
        <div className="grid grid-cols-1">
          <Input
            label="New email"
            value={tempData}
            placeholder="New email"
            type="text"
            onChange={({ target }) => setTempData(target.value)}
          />
          <span className="text-red-700 text-xs">{error}</span>
        </div>
        <div className="flex justify-end gap-4 pt-4">
          <button className="card-btn" onClick={() => setIsEmailChanged(false)}>
              CANCEL
          </button>
          <button className="card-btn-fill" onClick={() => {
            if(!validateEmail(tempData)){
              setError("Invalid Email");
              return;
            }
            setError("")
            handleUserDataChange(setEmail, setIsEmailChanged);
          }}>
              DONE
          </button>
        </div>
      </Modal>


      {/* for password */}
      <Modal 
        title="Change Password"
        isOpen={isPasswordChanged}
        onClose={() => setIsPasswordChanged(false)}
      >
        <Input
          label="New password"
          value={password}
          placeholder="New password"
          type="password"
          onChange={({ target }) => setPassword(target.value)}
        />

        <Input
          label="Confirm new password"
          value={confirmPassword}
          placeholder="Confirm new password"
          type="password"
          onChange={({ target }) => setConfirmPassword(target.value)}
        />
        <div className="flex justify-end gap-4 pt-4">
          <button className="card-btn" onClick={() => setIsPasswordChanged(false)}>
              CANCEL
          </button>
          <button className="card-btn-fill" onClick={updatePassword}>
              DONE
          </button>
        </div>
      </Modal>

      {/* Loader */}
      {loading && (
        <Loader background="bg-black/20" />
      )}
    </DashboardLayout>
  )
}

export default UserProfile;