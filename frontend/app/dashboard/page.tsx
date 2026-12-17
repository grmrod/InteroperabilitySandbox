import { Bold, Calendar, Calendar1, Calendar1Icon, Certificate, Check, ChevronDown, ChevronRight, CircleCheck, Clipboard, ClipboardCheck, Code, Download, ExternalLink, File, Flag, FolderUser, InfinityIcon, Info, InfoIcon, Italic, LayoutGrid, LayoutList, Link, List, Lock, LockIcon, LockKeyhole, LockOpen, MoveLeftIcon, Person, Redo, Search, Share, Share2, Share2Icon, TextAlignCenter, TextAlignEnd, TextAlignStart, Underline, Undo, User } from "lucide-react";

export default function Dashboard() {

  const SomeHeader = () => {
    return <section className="mb-5">
      <div className="p-1 rounded-xl">
            <p className="text-sm text-green-700">Register label</p>
          </div>
          <p className="text-5xl font-bold">Welcome to DG Portal</p>
          <p className="text-sm text-gray-600">The cooperative platform that offer safe access to patient information through our system</p>

          <p className="w-200 text-md mt-5">We bring the best option when it comes to medical information retrieval and with CMS Compliance for Interoperability we connect our system with every system compatible and certified and most secure just to ensure your patient safety</p>
          <div className="flex border-gray-300 border rounded-xl mt-2 p-1">
            <div className="flex flex-1 items-center pl-2">
              <FolderUser className="text-gray-600 mr-2" size={18} />
              <p className="text-sm text-gray-400">Whats your patient identifier</p>
            </div>
            <button className="p-2 flex justify-center items-center bg-green-700 rounded-md">
              <Search className="text-white mr-2" size={16} />
              <p className="text-sm text-white font-bold">Start search</p>
            </button>
          </div>

          <div className=" border border-gray-300 p-2 mt-1 rounded-xl">
            <div className=" flex p-2 border border-gray-300 rounded mb-1 items-center"><Certificate className="text-gray-600 mr-2" size={18} /><div className="flex flex-1"><p className="text-sm">Select patient identifier</p></div><ChevronRight size={18}/></div>
            <p className="text-xs text-gray-400 mb-2">Select which is going to be the patient identifier in order to locate the patient in our system.</p>
            <div className="bg-gray-100 rounded-xl h-40 border-dotted border border-gray-400 flex flex-col justify-center items-center">
              <p className="text-sm text-gray-500 font-bold">Drag and drop or select files (pdf, jpeg, png)</p>
              <p className="text-sm text-gray-500">Maximum file size 10 MB</p>
              <button className="mt-2 border border-gray-300 bg-white p-1 rounded-lg pl-2 pr-2">
                <p className="text-sm text-gray-500">Select file from PC</p>
              </button>
            </div>
            <div className="flex items-center mt-2"><p className="text-sm">Date of birth: </p>
            <div className="flex items-center border border-gray-300 p-1 rounded ml-2 pr-2">
              <Calendar1Icon size={16} />
              <div className="flex-1 flex items-center ml-2">
                <p className="text-sm">March 23, 2026 (2020/03/20)</p>
              </div>
            </div></div>
          </div>
          <div className="flex items-center mt-2 opacity-80">
            <Check className="text-green-700 ml-3 mr-1" size={16} />
            <p className="text-green-700 text-sm">ID patient identifier</p>

            <Lock className="text-green-700 ml-5 mr-1" size={16} />
            <p className="text-green-700 text-sm">Secure connection</p>

            <Share className="text-green-700 ml-5 mr-1" size={16} />
            <p className="text-green-700 text-sm">Save data exchange for payers</p>
          </div>
    </section>
  }

  return (
    <div className="flex flex-1 flex-col bg-[#f5f5f5]">
        <div className="flex p-2 border-b border-gray-300 items-center">
          <div className="h-3 w-3 bg-green-700 mr-2" />
          <p className="text-xl text-green-700 font-bold">DG Online.</p>
          <div className="flex-1 flex">
  
          </div>
          <button className="flex bg-white border items-center border-gray-300 p-1 rounded-xl pr-2 pl-2">
            <div className="h-6 w-6 flex justify-center items-center bg-[#689F38] rounded-full mr-1">
              <User className="text-white" size={16} />
            </div>
            <p className="text-sm mr-2">John Doeson</p>
            <ChevronDown className="ml-2" size={16} />
          </button>
        </div>
        
        <div className="flex-1 flex">
          {/* SIDEMENU */}
          <div className="flex w-50 flex-col border-r border-gray-300 bg-white p-2">
            <p className="text-xs text-gray-500">Sections</p>
            <div className="mt-3">
              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Patient</p>
              </div>
              <div className="ml-10 flex-col flex">
                <p className="text-sm">Demographics</p>
                <p className="text-sm">Identifiers</p>
                <p className="text-sm">Core Administrative details</p>
              </div>

              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Observation</p>
              </div>
              <div className="ml-10 flex-col flex">
                <div className="border-r-2 border-green-600"><p className="text-sm text-green-700 font-bold">Vitals</p></div>
                <p className="text-sm">Lab results</p>
                <p className="text-sm">Clinical assertions</p>
              </div>

              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Condition</p>
              </div>
              <div className="ml-10 flex-col flex">
                <p className="text-sm">Problems</p>
                <p className="text-sm">Diagnoses</p>
                <p className="text-sm">Clinical states being tracked</p>
              </div>

              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Diagnostic Report</p>
              </div>
              <div className="ml-10 flex-col flex">
                <p className="text-sm">Observation reference</p>
              </div>

              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Medication Request</p>
              </div>
              <div className="ml-10 flex-col flex">
                <p className="text-sm">Orders</p>
                <p className="text-sm">Prescriptions</p>
              </div>

              <p className="text-xs mt-2 mb-2 text-gray-500">Administrative information regarding the patient's client</p>
              <div className="flex items-center">
                <div className="h-2 w-2 bg-green-600 mr-2"/>
                <p className="text-sm">Practitioner, Organization, Device & Specimen</p>
              </div>
              
            </div>
          </div>
          {/* CONTAINER */}
          <div className="flex-4 flex flex-col p-10 bg-white">
            <SomeHeader />
            <div className="flex items-center mb-3">
              <div className="flex-1 flex items-center ">
                <p className="text-sm text-gray-500">HL7 FHIR (Fast Healthcare Interoperability Resources)</p>
                <ChevronRight className="text-gray-500" size={18}/>
                <p className="text-sm">Vitals Signs</p>
              </div>
              <button className="flex items-center ml-2 p-2 border border-gray-300 pl-2 pr-2 rounded-md">
                <File size={16} />
                <p className="text-sm ml-1">Show Complete Report</p>
              </button>
            </div>

            <div className="flex items-center bg-[#f5f5f5] p-2 rounded-lg mb-3 border border-gray-300">
              <InfoIcon size={20} />
              <div className="ml-3 flex flex-1 flex-col" >
                <p className="font-bold text-sm">Confidential Notification</p>
                <p className="text-sm text-gray-600">All information disclose here is completely confidential and cannot be share or distrubuted to any third party, only to authorized personal.</p>
                <div className="flex items-center mt-2">
                  <div className="h-4 w-4 border bg-white border-gray-500 rounded-sm mr-2" />
                  <p className="text-sm ml-2 mr-2">I have read all the terms of confidentiality </p>
                  <ExternalLink className="ml-2" size={16} />
                  <p className="text-sm underline ml-1">Confidentiality agreement</p>
                </div>
              </div>
            </div>

            <div className="flex items-center mt-4">
              <div className="flex-1 flex items-center"><p className="font-bold">Patient's Vitals</p><div className="ml-2 p-1 bg-[#ECEFF1] rounded-md pl-2 pr-2"><p className="text-xs text-[#546E7A]">Most Recent</p></div></div>
              <button className="flex items-center p-1 border border-gray-400 pl-2 pr-2 rounded-md">
                <Calendar size={16} />
                <p className="text-sm ml-2">2026/12/08</p>
              </button>
              <button className="flex items-center ml-2 p-2 border border-gray-400 pl-2 pr-2 rounded-md">
                <Download size={16} />
              </button>
              <button className="flex items-center ml-2 p-2 border border-gray-400 pl-2 pr-2 rounded-md">
                <Code size={16} />
                <p className="text-sm ml-1">Get XML</p>
              </button>
            </div>

            <div className="border-t border-gray-200 mt-2 mb-3"></div>
            <div className="p-2 border border-gray-300 rounded-tr-lg rounded-tl-lg ">
              
              <div className="flex items-center p-2 bg-[#E8F5E9] rounded-md mb-2">
                <CircleCheck className="text-[#1B5E20]" size={18} />
                <p className="text-xs font-bold ml-2 text-[#1B5E20]">Status check:</p>
                <p className="text-xs text-[#1B5E20] ml-1">Every vital sign for the patient is in range, for a regular adult.</p>
              </div>

              <div className="flex border-b border-gray-300 p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-1">Blood pressure</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">120/80</p>
                <p className="text-sm ml-1">mmHg</p>
              </div>

              <div className="flex border-b border-gray-300 p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-2">Pulse (heart rate)</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">95</p>
                <p className="text-sm ml-1">bpm</p>
              </div>

              <div className="flex border-b border-gray-300 p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-2">Respiratory rate</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">18</p>
                <p className="text-sm ml-1">breaths/min</p>
              </div>

              <div className="flex border-b border-gray-300 p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-2">Temperature (celcius)</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">37</p>
                <p className="text-sm ml-1">°C</p>
              </div>

              <div className="flex border-b border-gray-300 p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-2">Oxygen saturation</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">98</p>
                <p className="text-sm ml-1">%</p>
              </div>

              <div className="flex p-1">
                <div className="flex flex-1">
                  <p className="text-sm mr-2">Level of consciousness</p>
                  <button>
                    <Info className="text-gray-400" size={16} />
                  </button>
                </div>
                <p className="text-sm font-bold">Alert</p>
                <p className="text-sm ml-1">(GCS 15/15)</p>
              </div>

              <p className="text-gray-500 text-xs mt-2">Last vital signs taken on 2026/02/02 | RN</p>
            </div>
            <div className="flex items-center border border-orange-300 rounded-bl-lg rounded-br-lg">
              <div className="bg-orange-300 p-2 rounded-bl-lg mr-2">
                <Clipboard className="" size={18} />
              </div>
              <div className="flex-1 flex items-center">
                <p className="text-xs">RN Inicial - RN, Eduardo Rivera, M.D.</p>
              </div>
            </div>

            <p className="text-sm mt-2">This section has been selected as a downloadable resource which means you can get a report of the vitals signs on the patients record.</p>


            <div className="mt-4">
              <p className="text-md">Document preview</p>
              <div className="border-t border-gray-300 mt-2"/>
              <div className="flex mt-2">
                <div className="flex-1 flex items-center">
                  <button className="p-2 border border-gray-200">
                    <Undo size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <Redo size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <Bold size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <Italic size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <Underline size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <TextAlignStart size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <TextAlignCenter size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <TextAlignEnd size={16} />
                  </button>
                  <button className="p-2 border border-gray-200">
                    <List size={16} />
                  </button>
                </div>
                <button className="p-2 border border-gray-200">
                  <Link size={16} />
                </button>
                <button className="p-2 border border-gray-200">
                  <LayoutList size={16} />
                </button>
                <button className="p-2 border border-gray-200">
                  <LayoutGrid size={16} />
                </button>
              </div>
              <div className="h-200 rounded-xl p-4 bg-[#f5f5f5] border border-gray-200 mt-2">
                <div className="bg-white rounded-xl h-full w-full p-2">
                  <p className="text-sm">Preview of the document</p>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}
