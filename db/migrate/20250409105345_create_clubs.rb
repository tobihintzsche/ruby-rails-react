class CreateClubs < ActiveRecord::Migration[8.0]
  def change
    create_table :clubs do |t|
      t.string :name
      t.integer :founded
      t.string :city
      t.string :stadium
      t.references :league, null: false, foreign_key: true
      t.string :logo

      t.timestamps
    end
  end
end
