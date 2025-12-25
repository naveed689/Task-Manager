import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../components/layouts/DashboardLayout'
import moment from 'moment';
import AvatarGroup from '../../components/layouts/AvatarGroup';
import { LuSquareArrowOutUpRight } from 'react-icons/lu';
import Modal from '../../components/layouts/Modal';

const ViewTaskDetails = () => {
  const { id } = useParams();
  const[isModalOpen, setIsModalOpen] = useState(false);
  const[task, setTask] = useState(null);
  const[members, setMembers] = useState([]);

  const getStatusTagColor = (status) => {
    switch(status){
        case "In Progress":
            return "text-cyan-500 bg-cyan-50 border border-cyan-500/10";

        case "Completed":
            return "text-lime-500 bg-lime-50 border border-lime-500/10";

        default:
            return "text-violet-500 bg-violet-50 border border-violet-500/10";
    }
  };

  // get task info by id
  const getTaskDetailsById = async () => {
    try {
      const response  = await axiosInstance.get(API_PATHS.TASKS.GET_TASK_BY_ID(id));

      if(response.data){
        const taskInfo = response.data;
        setTask(taskInfo);
        setMembers(taskInfo.assignedTo);
      }
    } catch (error) {
      console.error("Error Fetching Task", error);
    }
  };

  // handle todo check
  const updateTodoChecklist = async (index) => {
    const todoCheckList = [...task.todoCheckList];
    const taskId = id;

    if(todoCheckList && todoCheckList[index]){
      todoCheckList[index].completed = !todoCheckList[index].completed;

      try {
        const response = await axiosInstance.put(API_PATHS.TASKS.UPDATE_TODO_CHECKLIST(taskId), { todoCheckList });
        if(response.status === 200){
          setTask(response.data?.task || task);
        } else {
          // optionally revert the option if API call fails
          todoCheckList[index].completed = !todoCheckList[index].completed;
        }
      } catch (error) {
        todoCheckList[index].completed = !todoCheckList[index].completed;
        
      }
    }
  };

  // handle attachment link click
  const handleLinkClick = (link) => {
    if(!/^https?:\/\//i.test(link)){
      link = "https://" + link; // default to https
    }
    window.open(link, "_blank");
  };

  useEffect(() => {
    if(id) {
      getTaskDetailsById();
    }

    return () => {}
  }, [id])
  

  return (
    <DashboardLayout activeMenu="My Tasks">
      <div className="mt-5">
        {task && (
          <div className="grid grid-cols-1 md:grid-cols-4 mt-4">
            <div className="form-card col-span-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xl md:text-xl font-medium">
                  {task?.title}
                </h2>

                <div
                  className={`text-[11px] md:text-[13px] font-medium ${getStatusTagColor(
                    task?.status
                  )} px-4 py-0.5 rounded`}
                >
                  {task?.status}
                </div>
              </div>

              <div className="mt-4">
                <InfoBox label="Description" value={task?.description} />
              </div>

              <div className="grid grid-cols-12 gap-4 mt-4">
                <div className="col-span-6 md:col-span-4">
                  <InfoBox label="Priority" value={task?.priority} />
                </div>

                <div className="col-span-6 md:col-span-4">
                  <InfoBox
                    label="Due Date"
                    value={
                      task?.dueDate
                        ? moment(task?.dueDate).format("Do MMM YYYY")
                        : "N/A"
                    }
                  />
                </div>

                <div className="col-span-6 md:col-span-4">
                  <label className="text-xs font-medium text-slate-500">
                    Assigned To
                  </label>

                  <div className="cursor-pointer" onClick={() => setIsModalOpen(true)}>
                    <AvatarGroup
                      avatars={
                        task?.assignedTo?.map(
                          (item) => item?.profileImageUrl
                        ) || []
                      }
                      maxVisible={5}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-2">
                <label className="text-xs font-medium text-slate-500">
                  Todo Checklist
                </label>

                {task?.todoCheckList?.map((item, index) => (
                  <TodoCheckList
                    key={`todo_${index}`}
                    text={item.text}
                    isChecked={item?.completed}
                    onChange={() => updateTodoChecklist(index)}
                  />
                ))}
              </div>
                <div className="mt-2">
                  <label className="text-xs font-medium text-slate-500">
                    Attachments
                  </label>
                  {task?.attachments?.length > 0 ? (
                    task?.attachments?.map((link, index) => (
                      <Attachment
                        key={`link_${index}`}
                        link={link}
                        index={index}
                        onClick={() => handleLinkClick(link)}
                      />
                  ))) : (
                    <p className="text-[12px] md:text-[13px] font-medium text-gray-800 mt-0.5">
                      No Attachments
                    </p>
                  )}
                </div>
            </div>
          </div>
        )}
      </div>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Task Members"
      >
        <div className="space-y-4 h-[60vh] overflow-y-auto">
          {members.map((member) => (
            <div
              key={member._id}
              className="flex items-center gap-4 p-3 border-b border-gray-200"
            >
              <img
                src={member.profileImageUrl || "/default-avatar.png"}
                className="w-10 h-10 object-cover rounded-full"
              />

              <div className="flex-1">
                <p className="font-medium text-gray-800">{member.name}</p>
                <p className="text-[13px] text-gray-500">{member.email}</p>
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </DashboardLayout>
  );
}

export default ViewTaskDetails

const InfoBox = ({ label, value }) => {
  return(
    <>
      <label className="text-xs font-medium text-slate-500">{label}</label>

      <p className="text-[12px] md:text-[13px] font-medium text-gray-800 mt-0.5">
        {value}
      </p>
    </>
  );
};

const TodoCheckList = ({ text, isChecked, onChange }) => {
  return (
    <div className="flex items-center gap-3 p-3">
      <input 
        type="checkbox"
        checked={isChecked}
        onChange={onChange}
        className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded-sm outline-none cursor-pointer"
      />

      <p className="text-[13px] text-gray-800">{text}</p>
    </div>
  );
};

const Attachment = ({ link, index, onClick }) => {
  return(
    <div 
      className="flex justify between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mb-3 mt-2 cursor-pointer"
      onClick={onClick}
    >
      <div className="flex-1 flex items-center gap-3">
        <span className="text-xs text-gray-400 font-semibold mr-2">
          {index < 9 ? `0${index + 1}` : index + 1}
        </span>

        <p className="text-xs text-black">{link}</p>
      </div>

      <LuSquareArrowOutUpRight className="text-gray-400"/>
    </div>
  );
};

