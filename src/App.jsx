import { useState } from 'react'
import './App.css'

const contractCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Day10ArraysAndMappings {
    uint[3] public favoriteNumbers;
    uint[] public scores;
    mapping(address => uint) public balances;

    struct Student {
        string name;
        uint age;
        bool enrolled;
    }

    Student[] public students;

    function setNumber(uint index, uint value) public {
        require(index < favoriteNumbers.length, "Invalid index");
        favoriteNumbers[index] = value;
    }

    function getNumber(uint index) public view returns (uint) {
        require(index < favoriteNumbers.length, "Invalid index");
        return favoriteNumbers[index];
    }

    function addScore(uint value) public {
        scores.push(value);
    }

    function removeLast() public {
        require(scores.length > 0, "No scores to remove");
        scores.pop();
    }

    function getScore(uint index) public view returns (uint) {
        require(index < scores.length, "Invalid index");
        return scores[index];
    }

    function getTotalScores() public view returns (uint) {
        return scores.length;
    }

    function deposit(uint amount) public {
        balances[msg.sender] += amount;
    }

    function getBalance(address user) public view returns (uint) {
        return balances[user];
    }

    function resetMyBalance() public {
        balances[msg.sender] = 0;
    }

    function addStudent(string memory _name, uint _age, bool _enrolled) public {
        students.push(Student(_name, _age, _enrolled));
    }

    function getStudent(uint index) public view returns (string memory, uint, bool) {
        require(index < students.length, "Invalid index");
        Student memory student = students[index];
        return (student.name, student.age, student.enrolled);
    }

    function getTotalStudents() public view returns (uint) {
        return students.length;
    }
}`

const INITIAL_FAVORITE_NUMBERS = [0, 0, 0]

function App() {
  const [favoriteNumbers, setFavoriteNumbers] = useState(INITIAL_FAVORITE_NUMBERS)
  const [fixedIndex, setFixedIndex] = useState('0')
  const [fixedValue, setFixedValue] = useState('')
  const [fixedMessage, setFixedMessage] = useState('Choose an index from 0 to 2.')

  const [scores, setScores] = useState([])
  const [newScore, setNewScore] = useState('')
  const [scoreIndex, setScoreIndex] = useState('0')
  const [scoreMessage, setScoreMessage] = useState('Add a score to begin.')

  const [balances, setBalances] = useState({})
  const [sender, setSender] = useState('0x1234...ABCD')
  const [depositAmount, setDepositAmount] = useState('')
  const [lookupAddress, setLookupAddress] = useState('0x1234...ABCD')
  const [balanceMessage, setBalanceMessage] = useState('Use any text to simulate a wallet address.')

  const [students, setStudents] = useState([])
  const [studentName, setStudentName] = useState('')
  const [studentAge, setStudentAge] = useState('')
  const [studentEnrolled, setStudentEnrolled] = useState(true)
  const [studentIndex, setStudentIndex] = useState('0')
  const [studentMessage, setStudentMessage] = useState('Add a student to begin.')

  const parseUnsignedInteger = (value) => {
    if (value === '') {
      return null
    }

    const parsed = Number(value)

    if (!Number.isInteger(parsed) || parsed < 0) {
      return null
    }

    return parsed
  }

  const handleSetNumber = () => {
    const index = parseUnsignedInteger(fixedIndex)
    const value = parseUnsignedInteger(fixedValue)

    if (index === null || index > 2 || value === null) {
      setFixedMessage('Enter a valid index from 0 to 2 and a non-negative number.')
      return
    }

    const nextNumbers = [...favoriteNumbers]
    nextNumbers[index] = value
    setFavoriteNumbers(nextNumbers)
    setFixedValue('')
    setFixedMessage(`favoriteNumbers[${index}] is now ${value}.`)
  }

  const handleGetNumber = () => {
    const index = parseUnsignedInteger(fixedIndex)

    if (index === null || index > 2) {
      setFixedMessage('Index must be 0, 1, or 2.')
      return
    }

    setFixedMessage(`getNumber(${index}) returns ${favoriteNumbers[index]}.`)
  }

  const handleAddScore = () => {
    const value = parseUnsignedInteger(newScore)

    if (value === null) {
      setScoreMessage('Enter a valid non-negative score.')
      return
    }

    setScores((currentScores) => {
      const nextScores = [...currentScores, value]
      setScoreMessage(`Added ${value}. Total scores: ${nextScores.length}.`)
      return nextScores
    })
    setNewScore('')
  }

  const handleRemoveLast = () => {
    if (scores.length === 0) {
      setScoreMessage('There is no score to remove.')
      return
    }

    const removedScore = scores[scores.length - 1]
    setScores(scores.slice(0, -1))
    setScoreMessage(`Removed the last score: ${removedScore}.`)
  }

  const handleGetScore = () => {
    const index = parseUnsignedInteger(scoreIndex)

    if (index === null || index >= scores.length) {
      setScoreMessage('Enter a valid score index from the current list.')
      return
    }

    setScoreMessage(`getScore(${index}) returns ${scores[index]}.`)
  }

  const handleDeposit = () => {
    const amount = parseUnsignedInteger(depositAmount)
    const currentSender = sender.trim()

    if (!currentSender) {
      setBalanceMessage('Enter a sender address first.')
      return
    }

    if (amount === null) {
      setBalanceMessage('Enter a valid non-negative deposit amount.')
      return
    }

    setBalances((currentBalances) => {
      const nextBalance = (currentBalances[currentSender] ?? 0) + amount
      const nextBalances = { ...currentBalances, [currentSender]: nextBalance }
      setBalanceMessage(`Deposited ${amount} for ${currentSender}. New balance: ${nextBalance}.`)
      return nextBalances
    })
    setLookupAddress(currentSender)
    setDepositAmount('')
  }

  const handleGetBalance = () => {
    const currentLookup = lookupAddress.trim()

    if (!currentLookup) {
      setBalanceMessage('Enter an address to check its balance.')
      return
    }

    setBalanceMessage(`getBalance(${currentLookup}) returns ${balances[currentLookup] ?? 0}.`)
  }

  const handleResetBalance = () => {
    const currentSender = sender.trim()

    if (!currentSender) {
      setBalanceMessage('Enter a sender address first.')
      return
    }

    setBalances((currentBalances) => ({
      ...currentBalances,
      [currentSender]: 0,
    }))
    setBalanceMessage(`resetMyBalance() set ${currentSender}'s balance to 0.`)
  }

  const handleAddStudent = () => {
    const age = parseUnsignedInteger(studentAge)
    const trimmedName = studentName.trim()

    if (!trimmedName || age === null) {
      setStudentMessage('Enter a student name and a valid non-negative age.')
      return
    }

    setStudents((currentStudents) => {
      const nextStudents = [
        ...currentStudents,
        { name: trimmedName, age, enrolled: studentEnrolled },
      ]
      setStudentMessage(`Added ${trimmedName}. Total students: ${nextStudents.length}.`)
      return nextStudents
    })
    setStudentName('')
    setStudentAge('')
    setStudentEnrolled(true)
  }

  const handleGetStudent = () => {
    const index = parseUnsignedInteger(studentIndex)

    if (index === null || index >= students.length) {
      setStudentMessage('Enter a valid student index from the list.')
      return
    }

    const student = students[index]
    setStudentMessage(
      `getStudent(${index}) returns { name: ${student.name}, age: ${student.age}, enrolled: ${student.enrolled} }.`,
    )
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Activity Day 10</p>
        <h1>Fixed Arrays, Dynamic Arrays, Mappings, and Structs</h1>
        <p className="hero-copy">
          This web app simulates the required Solidity behavior and includes the full
          contract you can submit for the activity.
        </p>
      </section>

      <section className="grid">
        <article className="card">
          <div className="card-header">
            <h2>Activity 1: Fixed Array Practice</h2>
            <span className="badge">uint[3]</span>
          </div>
          <p className="muted">Current array: [{favoriteNumbers.join(', ')}]</p>
          <div className="controls">
            <label>
              Index
              <input
                type="number"
                min="0"
                max="2"
                value={fixedIndex}
                onChange={(event) => setFixedIndex(event.target.value)}
              />
            </label>
            <label>
              Value
              <input
                type="number"
                min="0"
                value={fixedValue}
                onChange={(event) => setFixedValue(event.target.value)}
              />
            </label>
          </div>
          <div className="button-row">
            <button onClick={handleSetNumber}>setNumber</button>
            <button className="button-secondary" onClick={handleGetNumber}>
              getNumber
            </button>
          </div>
          <p className="status">{fixedMessage}</p>
        </article>

        <article className="card">
          <div className="card-header">
            <h2>Activity 2: Dynamic Array Practice</h2>
            <span className="badge">uint[]</span>
          </div>
          <p className="muted">Scores: {scores.length ? `[${scores.join(', ')}]` : '[]'}</p>
          <div className="controls">
            <label>
              New score
              <input
                type="number"
                min="0"
                value={newScore}
                onChange={(event) => setNewScore(event.target.value)}
              />
            </label>
            <label>
              Score index
              <input
                type="number"
                min="0"
                value={scoreIndex}
                onChange={(event) => setScoreIndex(event.target.value)}
              />
            </label>
          </div>
          <div className="button-row">
            <button onClick={handleAddScore}>addScore</button>
            <button className="button-secondary" onClick={handleRemoveLast}>
              removeLast
            </button>
            <button className="button-secondary" onClick={handleGetScore}>
              getScore
            </button>
          </div>
          <p className="status">getTotalScores() returns {scores.length}.</p>
          <p className="status">{scoreMessage}</p>
        </article>

        <article className="card">
          <div className="card-header">
            <h2>Activity 3: Wallet Balances</h2>
            <span className="badge">mapping</span>
          </div>
          <div className="controls">
            <label>
              Sender
              <input value={sender} onChange={(event) => setSender(event.target.value)} />
            </label>
            <label>
              Deposit amount
              <input
                type="number"
                min="0"
                value={depositAmount}
                onChange={(event) => setDepositAmount(event.target.value)}
              />
            </label>
            <label className="full-width">
              Lookup address
              <input
                value={lookupAddress}
                onChange={(event) => setLookupAddress(event.target.value)}
              />
            </label>
          </div>
          <div className="button-row">
            <button onClick={handleDeposit}>deposit</button>
            <button className="button-secondary" onClick={handleGetBalance}>
              getBalance
            </button>
            <button className="button-secondary" onClick={handleResetBalance}>
              resetMyBalance
            </button>
          </div>
          <div className="address-list">
            {Object.keys(balances).length === 0 ? (
              <p className="muted">No balances yet.</p>
            ) : (
              Object.entries(balances).map(([address, value]) => (
                <div className="address-item" key={address}>
                  <span>{address}</span>
                  <strong>{value}</strong>
                </div>
              ))
            )}
          </div>
          <p className="status">{balanceMessage}</p>
        </article>

        <article className="card">
          <div className="card-header">
            <h2>Activity 4: Struct + Array</h2>
            <span className="badge">Student[]</span>
          </div>
          <div className="controls">
            <label>
              Name
              <input
                value={studentName}
                onChange={(event) => setStudentName(event.target.value)}
              />
            </label>
            <label>
              Age
              <input
                type="number"
                min="0"
                value={studentAge}
                onChange={(event) => setStudentAge(event.target.value)}
              />
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={studentEnrolled}
                onChange={(event) => setStudentEnrolled(event.target.checked)}
              />
              Enrolled
            </label>
            <label>
              Student index
              <input
                type="number"
                min="0"
                value={studentIndex}
                onChange={(event) => setStudentIndex(event.target.value)}
              />
            </label>
          </div>
          <div className="button-row">
            <button onClick={handleAddStudent}>addStudent</button>
            <button className="button-secondary" onClick={handleGetStudent}>
              getStudent
            </button>
          </div>
          <p className="status">getTotalStudents() returns {students.length}.</p>
          <div className="student-list">
            {students.length === 0 ? (
              <p className="muted">No students added yet.</p>
            ) : (
              students.map((student, index) => (
                <div className="student-item" key={`${student.name}-${index}`}>
                  <span>#{index}</span>
                  <span>{student.name}</span>
                  <span>{student.age}</span>
                  <span>{student.enrolled ? 'Enrolled' : 'Not enrolled'}</span>
                </div>
              ))
            )}
          </div>
          <p className="status">{studentMessage}</p>
        </article>
      </section>

      <section className="card contract-card">
        <div className="card-header">
          <h2>Solidity Contract Answer</h2>
          <span className="badge">`contracts/Day10ArraysAndMappings.sol`</span>
        </div>
        <p className="muted">
          The same solution is saved in the project as a Solidity file for your activity
          submission.
        </p>
        <pre>
          <code>{contractCode}</code>
        </pre>
      </section>
    </main>
  )
}

export default App
