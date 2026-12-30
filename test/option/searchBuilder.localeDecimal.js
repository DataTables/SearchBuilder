describe('searchBuilder - locale decimal numbers', function() {
	let table;

	dt.libs({
		js: ['jquery', 'datatables', 'searchbuilder', 'datetime'],
		css: ['datatables', 'searchbuilder', 'datetime']
	});

	describe('Functional tests', function() {
		dt.html('basic');
		it('compares comma decimals without treating the decimal as a thousands separator', function() {
			$('#example').html('<thead><tr><th>Number</th></tr></thead><tbody></tbody>');

			table = $('#example').DataTable({
				data: [['33,33'], ['333,33'], ['1.333,33']],
				columnDefs: [{
					type: 'num-fmt',
					searchBuilderType: 'num-fmt',
					targets: '_all'
				}],
				dom: 'Qlfrtip',
				language: {
					decimal: ',',
					thousands: '.'
				},
				searchBuilder: {
					preDefined: {
						criteria: [{
							condition: '>',
							data: 'Number',
							value: ['300,5']
						}],
						logic: 'AND'
					}
				}
			});

			// The comparison value must still be read correctly after later draws
			table.draw();

			expect(table.rows({ search: 'applied' }).count()).toBe(2);
			expect($('#example tbody tr:eq(0) td:eq(0)').text()).toBe('333,33');
			expect($('#example tbody tr:eq(1) td:eq(0)').text()).toBe('1.333,33');
		});

		it('compares comma decimals with percent signs', function() {
			table.destroy();
			$('#example').html('<thead><tr><th>Number</th></tr></thead><tbody></tbody>');

			table = $('#example').DataTable({
				data: [['33,3%'], ['333,33%'], ['1\'333,33%']],
				columnDefs: [{
					type: 'num-fmt',
					searchBuilderType: 'num-fmt',
					targets: '_all'
				}],
				dom: 'Qlfrtip',
				language: {
					decimal: ',',
					thousands: '\''
				},
				searchBuilder: {
					preDefined: {
						criteria: [{
							condition: '>',
							data: 'Number',
							value: ['330%']
						}],
						logic: 'AND'
					}
				}
			});

			table.draw();

			expect(table.rows({ search: 'applied' }).count()).toBe(2);
			expect($('#example tbody tr:eq(0) td:eq(0)').text()).toBe('333,33%');
			expect($('#example tbody tr:eq(1) td:eq(0)').text()).toBe('1\'333,33%');
		});
	});
});