// Attendance Status
enum AttendanceStatus {
  Present = "Present",
  Leave = "Leave"
}

// Employee Interface
interface EmployeeInterface {
  id: number;
  name: string;
  email: string;

  addAttendance(date: string, status: AttendanceStatus): void;
  getAttendance(): [string, AttendanceStatus][]; // Returns tuple array
}


class ContractEmployee implements EmployeeInterface {
  readonly attendanceRecord: [string, AttendanceStatus][] = [];

  constructor(
    public id: number,
    public name: string,
    public email: string
  ) {}

  addAttendance(date: string, status: AttendanceStatus): void {
    this.attendanceRecord.push([date, status]);
  }

  getAttendance(): [string, AttendanceStatus][] {
    return this.attendanceRecord;
  }

  payrollCalculation(): number {
    const dailyWage = 360;
    const presentDays = this.attendanceRecord.filter(
      ([, status]) => status === AttendanceStatus.Present
    ).length;
    return presentDays * dailyWage;
  }
}

// Example usage
const emp1 = new ContractEmployee(1, "Dilna K Vasavan", "dilna@xminds.com");

emp1.addAttendance("2025-08-01", AttendanceStatus.Present);
emp1.addAttendance("2025-08-02", AttendanceStatus.Leave);
emp1.addAttendance("2025-08-03", AttendanceStatus.Leave);
emp1.addAttendance("2025-08-04", AttendanceStatus.Present);
emp1.addAttendance("2025-08-05", AttendanceStatus.Present);
emp1.addAttendance("2025-08-06", AttendanceStatus.Present);
emp1.addAttendance("2025-08-07", AttendanceStatus.Present);
emp1.addAttendance("2025-08-08", AttendanceStatus.Present);
emp1.addAttendance("2025-08-09", AttendanceStatus.Leave);
emp1.addAttendance("2025-08-10", AttendanceStatus.Leave);


// Attendance
console.log("Attendance Records:", emp1.getAttendance());

// Payroll calculation
console.log("Total Salary: ₹" + emp1.payrollCalculation());
