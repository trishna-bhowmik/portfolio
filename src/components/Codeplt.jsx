import React from 'react'
import { FaGithub } from 'react-icons/fa'
import { SiLeetcode, SiGeeksforgeeks, SiCodeforces, SiCodechef } from 'react-icons/si'

const codingProfiles = [
  {
    name: 'GitHub',
    icon: <FaGithub className="text-2xl text-gray-800" />,
    link: 'https://github.com/trishna-bhowmik',
    color: 'hover:text-black'
  },
  {
    name: 'LeetCode',
    icon: <SiLeetcode className="text-2xl text-orange-500" />,
    link: 'https://leetcode.com/u/Trishna_22/',
    color: 'hover:text-orange-500'
  },
  {
    name: 'Codeforces',
    icon: <SiCodeforces className="text-2xl text-blue-600" />,
    link: 'https://codeforces.com/profile/trishna_10',
    color: 'hover:text-blue-600'
  },
  {
    name: 'GeeksforGeeks',
    icon: <SiGeeksforgeeks className="text-2xl text-green-600" />,
    link: 'https://www.geeksforgeeks.org/user/thetritw63/',
    color: 'hover:text-green-600'
  },
  {
    name: 'CodeChef',
    icon: <SiCodechef className="text-2xl text-brown-600" />,
    link: 'https://www.codechef.com/users/trishna_10',
    color: 'hover:text-amber-800'
  },
]

const CodingProfiles = () => {
  return (
    <section id="coding" className="py-12 text-center">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Coding Profiles</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {codingProfiles.map((profile, idx) => (
          <a
            key={idx}
            href={profile.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-col items-center gap-2 p-4 rounded-lg transition transform hover:scale-105 ${profile.color}`}
          >
            {profile.icon}
            <span className="text-sm font-medium text-gray-700">{profile.name}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default CodingProfiles
