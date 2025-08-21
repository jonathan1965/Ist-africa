import { Search, Bell, ShoppingCart, LogIn, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const categories = [
    "All",
    "Technology",
    "Natural Science",
    "Business & Economics",
    "Arts Program",
    "Vocational",
    "Hospitality",
  ];

  const programs = [
    {
      id: 1,
      title: "Technology Program",
      subtitle: "Information & Media Technology",
      school: "Sundbybergs Gymnasium",
      location: "Stockholm",
      icon: "/Frame 33.png",
      bgColor: "bg-blue-500",
    },
    {
      id: 2,
      title: "Natural Science Program",
      subtitle: "Life Sciences (Biomedicine & Chemistry)",
      school: "Stockholm Science Academy",
      location: "Stockholm",
      icon: "/Frame 34.png",
      bgColor: "bg-gray-500",
    },
    {
      id: 3,
      title: "Business & Economics Program",
      subtitle: "International Business & Entrepreneurship",
      school: "Malmö Latinskola",
      location: "Stockholm",
      icon: "/Frame 34(1).png",
      bgColor: "bg-black",
    },
    {
      id: 4,
      title: "Arts Program",
      subtitle: "Music & Performing Arts",
      school: "Uppsala Estetiska Gymnasium",
      location: "Uppsala",
      icon: "/Frame 34(2).png",
      bgColor: "bg-orange-500",
    },
    {
      id: 5,
      title: "Vocational Program",
      subtitle: "Life Sciences (Biomedicine & Chemistry)",
      school: "Göteborgs Tekniska Gymnasium",
      location: "Stockholm",
      icon: "/Frame 34(3).png",
      bgColor: "bg-purple-500",
    },
    {
      id: 6,
      title: "Health & Social Care Program",
      subtitle: "International Business & Entrepreneurship",
      school: "Örebro Gymnasieskola",
      location: "Örebro",
      icon: "/image 6(1).png",
      bgColor: "bg-blue-600",
    },
  ];

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  return (
    <div>
      {" "}
      <ProgramDetailsModal
        open={open}
        onOpenChange={setOpen}
        program={{
          title: "Technology Program",
          subtitle: "Information & Media Technology",
          school: "Sundbybergs Gymnasium",
          location: "Stockholm",
          description:
            "Prepare for the future of innovation with studies in programming, digital media, and IT systems. This program combines theory with practical projects, giving you skills in software development, robotics, and probl...",
          courseOutline: {
            filename: "course-outline.pdf",
            size: "120kbs",
          },
        }}
      />
      <div className="flex flex-col min-h-screen ">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-3">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center space-x-9">
                <div className="flex items-center space-x-2">
                  <img src="logo.png" className="h-12" alt="" />
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex space-x-8">
                  <a
                    href="#"
                    className="text-gray-900 text-sm hover:text-teal-700"
                  >
                    Home
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 text-sm hover:text-teal-700"
                  >
                    Applications
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 text-sm hover:text-teal-700"
                  >
                    Applications
                  </a>
                </nav>
              </div>
              {/* User Actions */}
              <div className="flex items-center space-x-4">
                <Button variant="outline" className="relative px-2.5">
                  <svg
                    width="20"
                    height="21"
                    viewBox="0 0 20 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.9167 15.5C12.9167 17.1108 11.6109 18.4167 10 18.4167C8.38921 18.4167 7.08337 17.1108 7.08337 15.5"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M16.0259 15.5H3.97406C3.15996 15.5 2.5 14.84 2.5 14.026C2.5 13.635 2.6553 13.2601 2.93174 12.9836L3.43443 12.481C3.90327 12.0121 4.16667 11.3762 4.16667 10.7132V8.41671C4.16667 5.19505 6.77834 2.58337 10 2.58337C13.2217 2.58337 15.8333 5.19504 15.8333 8.41671V10.7132C15.8333 11.3762 16.0967 12.0121 16.5656 12.481L17.0682 12.9836C17.3447 13.2601 17.5 13.635 17.5 14.026C17.5 14.84 16.84 15.5 16.0259 15.5Z"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>

                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-600 text-white text-xs rounded-full flex items-center justify-center">
                    1
                  </span>
                </Button>
                <Button variant="outline" className="relative px-2.5">
                  <svg
                    width="20"
                    height="21"
                    viewBox="0 0 20 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.66663 13.8333L13.9334 13.2277C16.2071 13.0383 16.7175 12.5417 16.9695 10.2741L17.5 5.5"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                    />
                    <path
                      d="M5 5.5H18.3333"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                    />
                    <path
                      d="M5.00004 18.8333C5.92052 18.8333 6.66671 18.0871 6.66671 17.1667C6.66671 16.2462 5.92052 15.5 5.00004 15.5C4.07957 15.5 3.33337 16.2462 3.33337 17.1667C3.33337 18.0871 4.07957 18.8333 5.00004 18.8333Z"
                      stroke="#1C4757"
                      stroke-width="1.25"
                    />
                    <path
                      d="M14.1667 18.8333C15.0871 18.8333 15.8333 18.0871 15.8333 17.1667C15.8333 16.2462 15.0871 15.5 14.1667 15.5C13.2462 15.5 12.5 16.2462 12.5 17.1667C12.5 18.0871 13.2462 18.8333 14.1667 18.8333Z"
                      stroke="#1C4757"
                      stroke-width="1.25"
                    />
                    <path
                      d="M6.66663 17.1666H12.5"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                    />
                    <path
                      d="M1.66663 2.16663H2.47163C3.25886 2.16663 3.94508 2.68712 4.13601 3.42907L6.61539 13.0637C6.74068 13.5506 6.63346 14.0664 6.32349 14.468L5.52673 15.5"
                      stroke="#1C4757"
                      stroke-width="1.25"
                      stroke-linecap="round"
                    />
                  </svg>

                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-teal-600 text-white text-xs rounded-full flex items-center justify-center">
                    0
                  </span>
                </Button>
                <Button
                  onClick={() => navigate("/login")}
                  variant="outline"
                  size="sm"
                  className="flex bg-[#EFF2F3] items-center space-x-2"
                >
                  <svg
                    width="20"
                    height="21"
                    viewBox="0 0 20 21"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.5 5.50004C7.53887 4.58886 7.65443 4.00825 7.99789 3.56151C8.13117 3.38816 8.28663 3.23299 8.46033 3.09997C9.13492 2.58337 10.1142 2.58337 12.0727 2.58337H12.4902C14.8518 2.58337 16.0326 2.58337 16.7663 3.3156C17.5 4.04782 17.5 5.22635 17.5 7.58335V13.4167C17.5 15.7737 17.5 16.9522 16.7663 17.6845C16.0327 18.4167 14.8518 18.4167 12.4902 18.4167H12.0727C10.1142 18.4167 9.13492 18.4167 8.46033 17.9001C8.28665 17.7671 8.1312 17.612 7.99793 17.4386C7.65442 16.9918 7.53887 16.4111 7.5 15.4997"
                      stroke="#1C4757"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M12.5 10.4999H2.5M10.4167 13.4167C10.4167 13.4167 13.3333 11.2686 13.3333 10.5C13.3333 9.73145 10.4167 7.58337 10.4167 7.58337"
                      stroke="#1C4757"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>

                  <span>Log in</span>
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1">
          <div className=" max-w-6xl mx-auto px-4 sm:px-3 py-3">
            <section className="bg-primary rounded-2xl relative overflow-hidden">
              <img
                className="absolute top-0 left-0 "
                src="/Frame 88.png"
                alt=""
              />

              <div className="max-w-4xl mx-auto px-4 sm:px-3 py-12 relative">
                <div className="text-center">
                  <h2 className="text-2xl md:text-2xl font-semibold text-white mb-6">
                    Explore <br /> Programs for Your Future
                  </h2>

                  {/* Search Bar */}
                  <div className="flex max-w-lg space-x-3 mx-auto">
                    <div className="relative border-[#42829A] border-[1px] rounded-xl overflow-hidden bg-[#2F5D6E] flex-1">
                      <Search className="absolute z-20 left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <Input
                        type="text"
                        placeholder="Search by program, school, or location..."
                        className="pl-12 pr-4 py-6 placeholder:text-white/50 text-sm text-white bg-[#2F5D6E] backdrop-blur-sm border-0 rounded-l-lg focus:bg-[#2F5D6E]"
                      />
                    </div>
                    <FilterDropdown />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Featured Programs */}
          <section className="max-w-6xl mx-auto px-4 sm:px-3 py-5">
            <h3 className="text-xl font-semibold text-gray-900 mb-5">
              Featured Programs
            </h3>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category, index) => (
                <Button
                  key={category}
                  variant={index === 0 ? "default" : "outline"}
                  className={cn(
                    index === 0 ? "bg-primary hover:bg-primary" : "",
                    "rounded-xl"
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Program Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program) => (
                <Card
                  key={program.id}
                  className="hover:shadow-lg rounded-xl transition-shadow cursor-pointer"
                  onClick={() => setOpen(true)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      <img
                        className="border-[#42829A]/20 p-1 border-[1px] rounded-xl"
                        src={program.icon}
                        alt=""
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {program.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-4">
                          {program.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                          School
                        </span>
                        <p className="text-sm font-medium text-gray-900">
                          {program.school}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">
                          Location
                        </span>
                        <p className="text-sm font-medium text-gray-900">
                          {program.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-3 py-4 text-sm">
            <div className="flex justify-end space-x-8">
              <a href="#" className="text-gray-600 hover:text-teal-700">
                Support
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-700">
                FAQ
              </a>
              <a href="#" className="text-gray-600 hover:text-teal-700">
                Accessibility Options
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

("use client");

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, Download } from "lucide-react";

interface ProgramDetailsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  program?: {
    title: string;
    subtitle: string;
    school: string;
    location: string;
    description: string;
    courseOutline?: {
      filename: string;
      size: string;
    };
  };
}

function ProgramDetailsModal({
  open,
  onOpenChange,
  program,
}: ProgramDetailsModalProps) {
  if (!program) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg mx-auto p-0 gap-0">
        <DialogHeader className="p-4 pb-4 border-none">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-base font-medium">
              Program Details
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onOpenChange(false)}
              className="h-6 w-6 rounded-full"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="px-4 space-y-6">
          {/* Program Card */}
          <div className="flex items-start gap-3">
            <img src="/Frame 33.png" alt="" />
            <div className="flex-1">
              <h3 className="font-medium text-base">{program.title}</h3>
              <p className="text-sm text-muted-foreground">
                {program.subtitle}
              </p>
            </div>
          </div>

          {/* School and Location */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">School</p>
              <p className="font-medium">{program.school}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Location</p>
              <p className="font-medium">{program.location}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-sm text-muted-foreground mb-2">
              Short Description
            </p>
            <p className="text-sm leading-relaxed">{program.description}</p>
          </div>

          {/* Course Outline */}
          {program.courseOutline && (
            <div className="bg-red-50/20 border border-red-100 rounded-lg py-2 px-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                    <div className="w-4 h-4 bg-red-500 rounded-sm"></div>
                  </div>
                  <div>
                    <p className="font-medium text-sm">Course Outline</p>
                    <p className="text-xs text-muted-foreground">
                      Pdf {program.courseOutline.size}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                >
                  <Download className="h-3 w-3" />
                  Download
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 p-4 pt-4">
          <Button
            variant="outline"
            className="flex-1 bg-transparent"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button className="flex-1 bg-teal-700 hover:bg-teal-800">
            Add To Basket
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

import { useState } from "react";
import { ChevronDown, Filter } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const filterOptions = {
  "Program type": [
    "Bachelor's Degree",
    "Master's Degree",
    "Certificate Program",
    "Diploma Program",
  ],
  Specialization: [
    "Computer Science",
    "Engineering",
    "Business Administration",
    "Healthcare",
    "Design",
  ],
  Location: ["New York", "California", "Texas", "Florida", "Online"],
  "Technical year": [
    "1st Year",
    "2nd Year",
    "3rd Year",
    "4th Year",
    "Graduate",
  ],
};

export function FilterDropdown() {
  const [openSections, setOpenSections] = useState<string[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string[]>
  >({});

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const handleFilterChange = (
    category: string,
    option: string,
    checked: boolean
  ) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [category]: checked
        ? [...(prev[category] || []), option]
        : (prev[category] || []).filter((item) => item !== option),
    }));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          className="bg-[#2F5D6E] py-6  border-[#42829A] border-[1px] px-6 rounded-xl"
        >
          <svg
            width="25"
            height="24"
            viewBox="0 0 25 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.5 7H6.5"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.5 17H9.5"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M18.5 17H21.5"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M15.5 7H21.5"
              stroke="white"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M6.5 7C6.5 6.06812 6.5 5.60218 6.65224 5.23463C6.85523 4.74458 7.24458 4.35523 7.73463 4.15224C8.10218 4 8.56812 4 9.5 4C10.4319 4 10.8978 4 11.2654 4.15224C11.7554 4.35523 12.1448 4.74458 12.3478 5.23463C12.5 5.60218 12.5 6.06812 12.5 7C12.5 7.93188 12.5 8.39782 12.3478 8.76537C12.1448 9.25542 11.7554 9.64477 11.2654 9.84776C10.8978 10 10.4319 10 9.5 10C8.56812 10 8.10218 10 7.73463 9.84776C7.24458 9.64477 6.85523 9.25542 6.65224 8.76537C6.5 8.39782 6.5 7.93188 6.5 7Z"
              stroke="white"
              stroke-width="1.5"
            />
            <path
              d="M12.5 17C12.5 16.0681 12.5 15.6022 12.6522 15.2346C12.8552 14.7446 13.2446 14.3552 13.7346 14.1522C14.1022 14 14.5681 14 15.5 14C16.4319 14 16.8978 14 17.2654 14.1522C17.7554 14.3552 18.1448 14.7446 18.3478 15.2346C18.5 15.6022 18.5 16.0681 18.5 17C18.5 17.9319 18.5 18.3978 18.3478 18.7654C18.1448 19.2554 17.7554 19.6448 17.2654 19.8478C16.8978 20 16.4319 20 15.5 20C14.5681 20 14.1022 20 13.7346 19.8478C13.2446 19.6448 12.8552 19.2554 12.6522 18.7654C12.5 18.3978 12.5 17.9319 12.5 17Z"
              stroke="white"
              stroke-width="1.5"
            />
          </svg>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 p-0 rounded-xl" align="end">
        <div className="p-4 py-2 border-b">
          <h3 className="text-lg font-medium">Filter</h3>
        </div>

        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
          {Object.entries(filterOptions).map(([category, options]) => (
            <Collapsible
              key={category}
              open={openSections.includes(category)}
              onOpenChange={() => toggleSection(category)}
            >
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full border rounded-lg px-3 justify-between h-12 font-normal text-base hover:bg-transparent"
                >
                  <span>{category}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openSections.includes(category) ? "rotate-180" : ""
                    }`}
                  />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-3 pt-2 pb-4">
                {options.map((option) => (
                  <div key={option} className="flex items-center space-x-3">
                    <Checkbox
                      id={`${category}-${option}`}
                      checked={
                        selectedFilters[category]?.includes(option) || false
                      }
                      onCheckedChange={(checked) =>
                        handleFilterChange(category, option, checked as boolean)
                      }
                    />
                    <label
                      htmlFor={`${category}-${option}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {option}
                    </label>
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
