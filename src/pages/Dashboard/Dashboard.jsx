import React, { useState } from "react";
import { IoDocumentTextOutline, IoHeartCircleOutline } from "react-icons/io5";
import { AiOutlineUsergroupAdd } from "react-icons/ai";
import { HiOutlineUsers } from "react-icons/hi2";
import { FaRegHeart, FaRegUser, FaSearch } from "react-icons/fa";
import { Link } from "react-router";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Applied", value: 3, color: "#2563eb" },
  { name: "Shortlisted", value: 1, color: "#10b981" },
  { name: "Rejected", value: 1, color: "#f97316" },
];

// Demo Api
const company = {
  companyName: "Tech Solutions Ltd",
  userName: "Md Shohag Ali",
};

const myPostedJob = [
  {
    _id: 1,
    jobTitle: "Frontend Job",
    location: "Dhaka, Bangladesh",
    jobStatus: "Active",
    companyName: "Tech Solutions Ltd.",
    interviewTime: "Dec 20, 2026-10:00AM",
    companyLogo: "https://i.ibb.co.com/B24KVTjh/emplogo12.jpg",
  },
  {
    _id: 2,
    jobTitle: "Frontend Job",
    location: "Dhaka, Bangladesh",
    jobStatus: "Active",
    companyName: "DreamTech Ltd.",
    interviewTime: "Dec 20, 2026-10:00AM",
    companyLogo: "https://i.ibb.co.com/nsbL6knw/emplogo10.jpg",
  },
  {
    _id: 3,
    jobTitle: "Frontend Job",
    location: "Dhaka, Bangladesh",
    jobStatus: "Active",
    companyName: "NextGen IT",
    interviewTime: "Dec 20, 2026-10:00AM",
    companyLogo: "https://i.ibb.co.com/Kxq4rJQX/emplogo14.jpg",
  },
];

const appplicants = [
  {
    _id: 1,
    candidates_name: "Rahim Ali",
    appliedTime: "2h ago",
    photoURL: "https://i.ibb.co.com/yBhmt5Cj/user.jpg",
  },
  {
    _id: 2,
    candidates_name: "Korim Ali",
    appliedTime: "1h ago",
    photoURL: "https://i.ibb.co.com/bgWssMSV/user3.jpg",
  },
  {
    _id: 3,
    candidates_name: "Shohag Hossen",
    appliedTime: "5h ago",
    photoURL: "https://i.ibb.co.com/HD46BSKk/user5.jpg",
  },
];

const Dashboard = () => {
  const [role, setRole] = useState("candidates");

  const interview = myPostedJob.slice(0, 1);

  return (
    <div className="px-5 md:px-6 lg:px-8">
      {/* company dashboard */}
      {role === "company" && (
        <div>
          {/* Company Info */}
          <div className="py-4 md:py-5 lg:py-6">
            <h2 className="text-[20px] md:text-[25px] lg:text-[30px] 2xl:text-[35px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
              Welcome Back, {company?.companyName}
            </h2>
            <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#4f5e64]">
              Manage your job posting and find the best candidates.
            </p>
          </div>

          {/* 4 badge */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#095ffc] to-[#4987fa] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <IoDocumentTextOutline className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Posted Jobs
                </h3>
                <h2 className="text-[26px] md:text-[28px] lg:text-[30px] text-[#ffff] font-medium">
                  4
                </h2>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#05a97d] to-[#53d4b2] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <HiOutlineUsers className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Total Applicants
                </h3>
                <h2 className="text-[26px] md:text-[28px] lg:text-[30px] text-[#ffff] font-medium">
                  124
                </h2>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#6f3cfb] to-[#8d66fa] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <IoHeartCircleOutline className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Short Listed
                </h3>
                <h2 className="text-[26px] md:text-[28px] lg:text-[30px] text-[#ffff] font-medium">
                  28
                </h2>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#ff9c03] to-[#f8bb76] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <AiOutlineUsergroupAdd className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Hired
                </h3>
                <h2 className="text-[26px] md:text-[28px] lg:text-[30px] text-[#ffff] font-medium">
                  12
                </h2>
              </div>
            </div>
          </div>

          {/*  */}
          <div className="flex items-start flex-col lg:flex-row gap-6 md:gap-7 lg:gap-8 py-6 md:py-8 lg:py-10">
            {/* My Posted Job */}
            <div className="w-full lg:w-[60%] bg-[#ffff] p-4 md:p-5 lg:p-6 rounded-xl border border-[#e9e9e9]">
              {/* Heading */}
              <div className="flex items-center justify-between pb-4 md:pb-5 lg:pb-6">
                <h4 className="text-[16px] md:text-[18px] lg:text-[20px] font-medium md:font-semibold text-[#05264e]">
                  My Posted Job
                </h4>
                <Link
                  className="text-[#3c65f5] hover:text-[#1747f3] hover:underline duration-500"
                  to={""}
                >
                  View All
                </Link>
              </div>

              {/* Job card */}
              <div className="flex flex-col gap-4 md:gap-5">
                {myPostedJob?.map((job) => (
                  <div
                    className="flex items-center justify-between border border-[#e9e9e9] p-4 md:p-5 lg:p-6 rounded-xl"
                    key={job?._id}
                  >
                    <div className="flex gap-3 md:gap-4 lg:gap-5">
                      <div className="h-14 md:h-16 lg:h-18 w-14 md:w-16 lg:w-18 flex items-center justify-center rounded-md overflow-hidden border border-[#e9e9e9]">
                        <img
                          className="h-full w-full"
                          src={job?.companyLogo}
                          alt="image"
                        />
                      </div>
                      <div>
                        <h4 className="text-[16px] md:text-[17px] lg:text-[18px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
                          {job?.jobTitle}
                        </h4>
                        <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                          {job?.location}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="px-2.5 md:px-5 lg:px-8 py-1.5 md:py-2 lg:py-2.5 text-[14px] md:text-[16px] bg-green-200 rounded-lg">
                        {job?.jobStatus}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Applicants */}
            <div className="w-full lg:w-[40%] bg-[#ffff] p-4 md:p-5 lg:p-6 rounded-xl border border-[#e9e9e9]">
              {/* Heading */}
              <div className="flex items-center justify-between pb-4 md:pb-5 lg:pb-6">
                <h4 className="text-[16px] md:text-[18px] lg:text-[20px] font-medium md:font-semibold text-[#05264e]">
                  Recent Applicants
                </h4>
                <Link
                  className="text-[#3c65f5] hover:text-[#1747f3] hover:underline duration-500"
                  to={""}
                >
                  View All
                </Link>
              </div>

              {/* Applicants card */}
              <div className="flex flex-col gap-4 md:gap-5">
                {appplicants?.map((applicant) => (
                  <div
                    className="flex items-center justify-between border border-[#e9e9e9] p-4 md:p-5 lg:p-6 rounded-xl"
                    key={applicant?._id}
                  >
                    <div className="flex gap-3 md:gap-4 lg:gap-5">
                      <div className="h-14 md:h-16 lg:h-18 w-14 md:w-16 lg:w-18 flex items-center justify-center rounded-md overflow-hidden border border-[#e9e9e9]">
                        <img
                          className="h-full w-full"
                          src={applicant?.photoURL}
                          alt="image"
                        />
                      </div>
                      <div>
                        <h4 className="text-[16px] md:text-[17px] lg:text-[18px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
                          {applicant?.candidates_name}
                        </h4>
                        <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                          Applied {applicant?.appliedTime}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="px-2.5 md:px-5 lg:px-8 py-1.5 md:py-2 lg:py-2.5 text-[14px] md:text-[16px] bg-green-200 rounded-lg">
                        Open
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* candidates dashboard */}
      {role === "candidates" && (
        <div>
          {/* Company Info */}
          <div className="py-4 md:py-5 lg:py-6">
            <h2 className="text-[20px] md:text-[25px] lg:text-[30px] 2xl:text-[35px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
              Welcome Back, {company?.userName}
            </h2>
            <p className="text-[14px] md:text-[16px] lg:text-[18px] text-[#4f5e64]">
              Explor the best job opportunities for your career.
            </p>
          </div>

          {/* 4 badge */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#095ffc] to-[#4987fa] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <FaSearch className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Find Jobs
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#ffff]">
                  Discover your perfect job
                </p>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#05a97d] to-[#53d4b2] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <IoDocumentTextOutline className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  My Applications
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#ffff]">
                  Track your applications
                </p>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#6f3cfb] to-[#8d66fa] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <FaRegHeart className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  Saved Jobs
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#ffff]">
                  Keep jobs for later
                </p>
              </div>
            </div>
            <div className="flex gap-4 md:gap-5 lg:gap-6 bg-linear-to-r from-[#ff9c03] to-[#f8bb76] p-4 md:p-5 lg:p-6 rounded-xl">
              <div>
                <FaRegUser className="text-[40px] md:text-[45px] lg:text-[50px] text-[#ffff]" />
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] lg:text-[21px] text-[#ffff] font-medium lg:font-semibold">
                  My Profile
                </h3>
                <p className="text-[14px] md:text-[16px] text-[#ffff]">
                  Manage your profile
                </p>
              </div>
            </div>
          </div>

          {/* Recommended Jobs */}
          <div className="flex items-start flex-col lg:flex-row gap-6 md:gap-7 lg:gap-8 py-6 md:py-8 lg:py-10">
            {/* Recommended Jobs Header */}
            <div className="w-full lg:w-[60%] bg-[#ffff] p-4 md:p-5 lg:p-6 rounded-xl border border-[#e9e9e9]">
              {/* Heading */}
              <div className="flex items-center justify-between pb-4 md:pb-5 lg:pb-6">
                <h4 className="text-[16px] md:text-[18px] lg:text-[20px] font-medium md:font-semibold text-[#05264e]">
                  Recommended Jobs
                </h4>
                <Link
                  className="text-[#3c65f5] hover:text-[#1747f3] hover:underline duration-500"
                  to={""}
                >
                  View All
                </Link>
              </div>

              {/* Job card */}
              <div className="flex flex-col gap-4 md:gap-5">
                {myPostedJob?.map((job) => (
                  <div
                    className="flex items-center justify-between border border-[#e9e9e9] p-4 md:p-5 lg:p-6 rounded-xl"
                    key={job?._id}
                  >
                    <div className="flex gap-3 md:gap-4 lg:gap-5">
                      <div className="h-14 md:h-16 lg:h-18 w-14 md:w-16 lg:w-18 flex items-center justify-center rounded-md overflow-hidden border border-[#e9e9e9]">
                        <img
                          className="h-full w-full"
                          src={job?.companyLogo}
                          alt="image"
                        />
                      </div>
                      <div>
                        <h4 className="text-[16px] md:text-[17px] lg:text-[18px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
                          {job?.jobTitle}
                        </h4>
                        <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                          {job?.companyName}
                        </p>
                        <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                          {job?.location}
                        </p>
                      </div>
                    </div>
                    <div>
                      <button className="px-2.5 md:px-5 lg:px-8 py-1.5 md:py-2 lg:py-2.5 text-[14px] md:text-[16px] bg-[#3c65f5] hover:bg-[#05264e] text-[#ffff] rounded-lg">
                        Apply Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Status */}
            <div className="w-full lg:w-[40%] flex flex-col gap-6 md:gap-5 lg:gap-6">
              <div className="bg-[#ffff] p-4 md:p-5 lg:p-6 rounded-xl border border-[#e9e9e9]">
                {/* Heading */}
                <div className="pb-4 md:pb-5 lg:pb-6">
                  <h4 className="text-[16px] md:text-[18px] lg:text-[20px] font-medium md:font-semibold text-[#05264e]">
                    Application Status
                  </h4>
                </div>

                {/* Applicants Status Chart */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
                  <div className="w-40 h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={52}
                          outerRadius={80}
                          paddingAngle={2}
                          stroke="none"
                        >
                          {data.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  {/* Legend */}
                  <div className="w-full lg:w-1/2">
                    {data.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between gap-2 pb-4"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.color }}
                          ></span>

                          <span className="text-sm font-medium">
                            {item.name}
                          </span>
                        </div>

                        <span className="font-semibold text-gray-700">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Interview Time */}
              <div className="bg-[#ffff] p-4 md:p-5 lg:p-6 rounded-xl border border-[#e9e9e9]">
                {/* Heading */}
                <div className="flex items-center justify-between pb-4 md:pb-5 lg:pb-6">
                  <h4 className="text-[16px] md:text-[18px] lg:text-[20px] font-medium md:font-semibold text-[#05264e]">
                    Upcoming Interviews
                  </h4>
                  <Link
                    className="text-[#3c65f5] hover:text-[#1747f3] hover:underline duration-500"
                    to={""}
                  >
                    View All
                  </Link>
                </div>
                <div className="flex flex-col gap-4 md:gap-5">
                  {interview?.map((job) => (
                    <div
                      className="flex items-center justify-between border border-[#e9e9e9] p-4 md:p-5 lg:p-6 rounded-xl"
                      key={job?._id}
                    >
                      <div className="flex gap-3 md:gap-4 lg:gap-5">
                        <div className="h-14 md:h-16 lg:h-18 w-14 md:w-16 lg:w-18 flex items-center justify-center rounded-md overflow-hidden border border-[#e9e9e9]">
                          <img
                            className="h-full w-full"
                            src={job?.companyLogo}
                            alt="image"
                          />
                        </div>
                        <div>
                          <h4 className="text-[16px] md:text-[17px] lg:text-[18px] font-medium md:font-semibold lg:font-bold text-[#05264e]">
                            {job?.jobTitle}
                          </h4>
                          <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                            {job?.companyName}
                          </p>
                          <p className="text-[14px] md:text-[16px] text-[#4f5e64] line-clamp-1">
                            {job?.interviewTime}
                          </p>
                        </div>
                      </div>
                      <div>
                        <div className="px-2.5 md:px-5 lg:px-8 py-1.5 md:py-2 lg:py-2.5 text-[14px] md:text-[16px] bg-green-300 text-[#05264e] rounded-lg">
                          Details
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin dashboard */}
      {role === "admin" && (
        <div>
          <div>Admin</div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
