// //BTTH OOP//
// //B1: Tạo interface Animal
// interface IAnimal {
//     name: string;
//     age: number;
//     category: string|number|boolean; // Loại động vật (có thể là chuỗi hoặc số hoặc boolean)
//     //CÁC PHƯƠNG THỨC
//     makeSound(): string;//trả về âm thanh động vật
//     getDetails(): string;//Lấy thông tin chi tiết cua động vật
//     move(): string;//Mô tả hành động di chuyển của động vật
//     feed(): string;//Mô tả về thông tin thức ăn của động vật
// }
// //B2: Tạo abstract class Animal
// abstract class Animal implements IAnimal {
//     constructor(
//         name: string,
//         age: number,
//         category: string| number | boolean
//     ) {
//         this.name = name;
//         this.age = age;
//         this.category = category;
//     }
//             this.category = category;   
//         }
//         makeSound(): string{
//             return``
//         }
//         getDetails(): string{
//             return``
//         }
//         feed(): string{
//             return``
//         }
//         move(): string {
//             return ``
//         }
//     )
//     //B3: Tạo các class con kế thừa từ Animal
//     class Bird extends Animal {
//         wingSpan: number|string; // Chiều dài cánh
//         constructor(name: string, age: number, wingSpan: number) {
//             super(name, age, wingSpan);
//             this.name = name;
//             this.age = age;
//             this.wingSpan = wingSpan;
//         }
//         move(): string {
//             return `Phương thức di chuyển chủa chim là bay`
//         }
//     }
//     class Mammal extends Animal {
//         //Động vật có vú
//         furColor: string;
//         constructor(name: string, age: number, furColor: string) {
//             super(name, age, furColor);
//             this.name = name;
//             this.age = age;
//             this.furColor = furColor;
//         }
//         move(): string {
//             return `Phương thức di chuyển chủa động vật có vú là chạy`
//         }
//     }
//     class Reptile extends Animal {
//         //Động vật bò sát
//         venomous: boolean; // Có nọc độc hay không
//         constructor(name: string, age: number, venomous: boolean) {
//             super(name, age, venomous);
//             this.name = name;
//             this.age = age;
//             this.venomous = venomous;
//         }
//         move(): string {
//             return `Mô phỏng phương thức di chuyển chủa động vật bò sát là bò`
//         }
//     }