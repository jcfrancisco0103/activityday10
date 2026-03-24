// SPDX-License-Identifier: MIT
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
}
