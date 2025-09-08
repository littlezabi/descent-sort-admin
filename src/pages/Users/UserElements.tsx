import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import DefaultInputs from "../../components/form/form-elements/DefaultInputs";
import PageMeta from "../../components/common/PageMeta";
import UsersTable from "./UsersTable";
import { Modal } from "../../components/ui/modal";

export default function UsersElements() {
  return (
    <div>
      <PageMeta
        title="React.js Form Elements Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Form Elements  Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Manage Users" />
      <div className="">
        <div className="mb-8">
          <Modal
            isOpen={true}
            onClose={()=>{}}
            className=''
            showCloseButton ={true} 
            isFullscreen = {false}
          >
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
            <h1>hello</h1>falsefalsefalsefalsefalsefalsefalsefalsefalsefalse
          </Modal>
            <UsersTable/>
        </div>
          <DefaultInputs />
          {/* <SelectInputs />
          <TextAreaInput />
          <InputStates /> */}
        </div>
      </div>
  );
}
