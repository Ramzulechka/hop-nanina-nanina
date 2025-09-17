import { useState } from 'react'
import './index.css'

const App = () => {
  let [addModal, setAddModal] = useState(false)
  let [infoModal, setInfoModal] = useState(false)
  let [inpName, setInpName] = useState("")
  let [inpAge, setInpAge] = useState("")
  let [idx, setIdx] = useState(null)
  let [infoUser, setInfoUser] = useState(null)

  let [users, setUsers] = useState([
    { 
      name: "Haydarsho",
      age: "20",
      id: "1" 
    },
    { 
      name: "Yahyo",
      age: "15", 
      id: "2" 
    },
    { 
      name: "Ramziya", 
      age: "40", 
      id: "3" 
    }
  ]);


  function openAddModal() {
    setInpName("")
    setInpAge("")
    setIdx(null)
    setAddModal(true)
  }


  function editInfo(user) {
    setInpName(user.name)
    setInpAge(user.age)
    setIdx(user.id)
    setAddModal(true)
  }


  function saveUser() {
    if (idx) {
      setUsers(users.map((u) =>
        u.id == idx ? { ...u, name: inpName, age: inpAge } : u
      ))
    } else {
      let newUser = {
        name: inpName,
        age: inpAge,
        id: String(users.length + 1)
      }
      setUsers([...users, newUser])
    }
    setAddModal(false)
  }


  function deleteUser(id) {
    setUsers(users.filter((e) => e.id != id))
  }


  function openInfo(user) {
    setInfoUser(user)
    setInfoModal(true)
  }

  return (
    <div className='p-[40px]'>

      <button
        className='border p-[10px] rounded-[10px] bg-[pink] border-[pink] text-[white] font-bold'
        onClick={openAddModal}
      >
        Add New User
      </button><br /><br />

      {addModal && (
        <div className='absolute left-110 bg-[white] shadow-xl p-[10px] rounded-[10px] flex flex-col justify-center gap-[10px]'>
          <input
            className='border p-[10px] w-100 rounded-[10px]'
            onChange={(e) => setInpName(e.target.value)}
            value={inpName}
            placeholder='Name...'
            type="text"
          />
          <input
            className='border p-[10px] w-100 rounded-[10px]'
            onChange={(e) => setInpAge(e.target.value)}
            value={inpAge}
            placeholder='Age...'
            type="text"
          />
          <div className='flex w-100 justify-between'>
            <button
              className='p-[10px] border bg-[green] text-[white] rounded-[10px] font-bold'
              onClick={saveUser}
            >
              Save
            </button>
            <button
              className='p-[10px] border bg-[red] text-[white] rounded-[10px] font-bold'
              onClick={() => setAddModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

    
      {infoModal && infoUser && (
        <div className='absolute left-110 bg-[white] shadow-xl p-[20px] rounded-[10px] flex flex-col justify-center gap-[10px] w-[250px]'>
          <h2 className='font-bold text-[18px] text-center'>User Info</h2>
          <p><b>Name:</b> {infoUser.name}</p>
          <p><b>Age:</b> {infoUser.age}</p>
          <p>Lorem ipsum dolor sit.</p>
          <button
            className='mt-[10px] p-[10px] border bg-[red] text-[white] rounded-[10px] font-bold'
            onClick={() => setInfoModal(false)}
          >
            Close
          </button>
        </div>
      )}

      <table className='w-[90%] text-center border mt-[20px]'>
        <thead className='border'>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className='border'>
          {users.map((e) => {
            return (
              <tr className='border' key={e.id}>
                <td className='border'>{e.id}</td>
                <td className='border'>{e.name}</td>
                <td className='border'>{e.age}</td>
                <td className='p-[5px] w-110'>
                  <div className='flex gap-[20px] justify-center'>
                    <button
                      onClick={() => deleteUser(e.id)}
                      className='p-[10px] bg-[#ff00007d] text-[white] font-bold rounded-[10px]'
                    >
                      delete
                    </button>
                    <button
                      onClick={() => editInfo(e)}
                      className='p-[10px] bg-[#66b6ffab] text-[white] font-bold rounded-[10px]'
                    >
                      edit
                    </button>
                    <button
                      onClick={() => openInfo(e)}
                      className='p-[10px] bg-[#2ff60080] text-[white] font-bold rounded-[10px]'
                    >
                      info
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default App
