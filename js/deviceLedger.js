const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

function loadLedger(json) {
  return JSON.parse(json);
}

function checkoutDevice(ledger, assetTag, borrower) {

	const updateLedger = loadLedger(serializeLedger(ledger));

	if (!updateLedger[assetTag]) {
		return {
			ledger: updateLedger,
			message: `Device ${assetTag} was not found.`
		};
		}
		const device = updateLedger[assetTag]; 

		if(device.status === "CheckedOut") {
			return{
				ledger: updateLedger,
				message: `Devcie ${assetTag} is already checked out.`
			};
		}

		device.borrower.name = borrower.name;
		device.borrower.email = borrower.email;
		device.status = "CheckedOut"

		return {
			ledger: updateLedger,
				message: `Device ${assetTag} checked out to ${borrower.name}.`
		};

}

function checkinDevice(ledger, assetTag) {

		const updatedLedger = loadLedger(serializeLedger(ledger));
		const device = updatedLedger[assetTag];

		if(!device) {
			return {
				ledger: updatedLedger,
				message: `Device ${assetTag} was not found.`
			};
		}

		device.borrower.name = "";
		device.borrower.email = "";
		device.dueDate ="";
		device.status = "CheckedIn";

		return { ledger: updatedLedger, message: `Device ${assetTag} checked in successfully.` }; 
		

}


function listOverdueDevices(ledger, today) {
  const overdueDevices = [];

  function convertDate(date) {
    const [month, day, year] = date.split("/").map(Number);
    return year * 10000 + month * 100 + day;
  }

  for (const assetTag in ledger) {
    const device = ledger[assetTag];

    if (
      device.status === "CheckedOut" &&
      device.dueDate &&
      convertDate(device.dueDate) < convertDate(today)
    ) {
      overdueDevices.push({ assetTag, ...device });
    }
  }

  overdueDevices.sort((a, b) => {
    return convertDate(a.dueDate) - convertDate(b.dueDate);
  });

  return overdueDevices;
}



// function listOverdueDevices(ledger, today) {
// 	const overdueDevices = [];

// 		for (const assetTag in ledger) {
// 			const device = ledger[assetTag];
// 			if (device.status === "CheckedOut" && new Date(device.dueDate) < new Date(today)) {
// 				overdueDevices.push({ assetTag, ...device });
// 			}
// 		}
		
// 	return overdueDevices;
// }