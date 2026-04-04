class ContactPageClass {
	public pendingStates = $state({
		contactIsPending: false
	});

	public errorStates = $state({
		contactErrors: {} as Record<string, string[]>
	});

	public contactInputs = $state({
		firstName: '',
		lastName: '',
		email: '',
		phone: '',
		city: '',
		hearAbout: '',
		message: ''
	});

	public resetContactFields = () => {
		this.contactInputs.firstName = '';
		this.contactInputs.lastName = '';
		this.contactInputs.email = '';
		this.contactInputs.phone = '';
		this.contactInputs.city = '';
		this.contactInputs.hearAbout = '';
		this.contactInputs.message = '';
	};

	public clearFieldError(fieldName: string) {
		if (this.errorStates.contactErrors[fieldName]) {
			delete this.errorStates.contactErrors[fieldName];
		}
	}

	public clearAllErrors() {
		this.errorStates.contactErrors = {};
	}
}

export const contactPageClass = new ContactPageClass();
